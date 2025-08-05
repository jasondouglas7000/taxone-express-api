import express from 'express';
const { Express, Request, Response} = express;
let sourceConfig = express();
import { sequelize, SourceConfig, DSTable, DSColumn } from '../model/index.model.ts';
import { DSColumnPage } from '../model.ts';
import { Sequelize } from 'sequelize';

const postgresPrefix = 'postgres://';
const metadataQueryTemplate = "SELECT attname, atttypid::regtype FROM pg_attribute p, pg_class c where p.attrelid =  c.oid and relname = '%TABLE_NAME%' and atttypid::regtype not in ('oid','cid', 'xid', 'tid') order by atttypid"

let tables = [];

const getList = async (req: Request, res: Response) => {
    console.log("in ");
    let sourceConfigs = await SourceConfig.findAll();
    res.send(sourceConfigs);
};

const getByDataSourceType = async (req: Request, res: Response) => {
    let sourceConfig = await SourceConfig.findOne({where : { dataSourceType : req.params.dataSourceType}} );
    res.send(sourceConfig);
};

const getByDataSourceTypeDsTables = async (req: Request, res: Response) => {
    let dsTables = null;
    if (tables.length > 0){
        dsTables = tables.map(t => {return {'id': t.id, 'name' : t.name };});
    }else{
        dsTables = await DSTable.findAll({include: [{ association : 'SourceConfig', where: {dataSourceType : req.params.dataSourceType}}]});
    }
    res.send(dsTables);
};

const getDataSourceTypeDsTablesDsColumns = async (req: Request, res: Response) => {
    let page = req.query.page as number;
    let size = req.query.size as number;
    let offset = parseInt(page * size);
    let dsPage = new DSColumnPage();
    if (tables.length > 0){
        let table = tables.find(t => t.id == req.params.dsTableId);
        let cleanTable = {'id' : table.id, 'name' : table.name};
        let count = table.columns.length;
        let columns = [...table.columns];
        //console.log('columns.length:' + columns.length + "  - offset:" + offset + " - offset + size:" + (parseInt(offset) + parseInt(size)));
        columns = columns.slice(offset, parseInt(offset) + parseInt(size));
        //console.log('columns.length:' + columns.length);
        columns.forEach(c => c.dsTable = cleanTable);
        dsPage.content = columns;
        let pages = parseInt(count / size);
        if (count % size != 0){
            pages++;
        }
        dsPage.totalPages = pages;
    }else{
        let { count, rows } = await DSColumn.findAndCountAll({include: [{ association : 'DSTable', where: {id : req.params.dsTableId}}], offset: offset, limit: size});
        let dsColumnsNew = [];
        for (let x=0; x < rows.length; x++){
            let dsColumn = rows[x];
            let dsColumnNew = JSON.parse(JSON.stringify(dsColumn));
            dsColumnNew.dsTable = dsColumn.DSTable;
            dsColumnsNew.push(dsColumnNew);
        }
        dsPage.content = dsColumnsNew;
        let pages = parseInt(count / size);
        if (count % size != 0){
            pages++;
        }
        dsPage.totalPages = pages;
    }
    res.send(dsPage);
};

const post = async (req: Request, res: Response) => {
    let sourceConfig = req.body;
    console.log('sourceConfig.dataSourceType:' + sourceConfig.dataSourceType);
    sourceConfig = await SourceConfig.upsert(sourceConfig);
    //console.log('sourceConfig.dataSourceType:' + sourceConfig.dataSourceType);
    sourceConfig = await SourceConfig.findOne({where: {dataSourceType: req.params.dataSourceType}});
    if (tables.length > 0){
        for (let x=0; x < tables.length; x++){
            let table = tables[x];
            let storeTable = await DSTable.findOne({where: {name: table.name.trim()}});
            /*console.log("storeTable");
            console.log(storeTable);*/
            if (storeTable == null){
                storeTable = await DSTable.create({name: table.name});
                
                console.log(table.columns);
                for (let y=0; y < table.columns.length; y++){
                    let column = table.columns[y];
                    let storeColumn = await DSColumn.create(column);
                    storeTable.addDSColumn(storeColumn);
                }
                storeTable.setSourceConfig(sourceConfig);
            }
        }
        tables = [];
    }
    res.send(sourceConfig);
};


const postMetadata = async (req: Request, res: Response) => {
    let sourceConfig = req.body;
    tables = [];
    
    let idxPostgres = sourceConfig.url.indexOf(postgresPrefix) + postgresPrefix.length;
    let url = sourceConfig.url.substr(0, idxPostgres) +  sourceConfig.username + ":" + sourceConfig.password + "@" + sourceConfig.url.substr(idxPostgres);
    
    //console.log(url);
    let sequelizeDS = new Sequelize(url);
    let tableNames = sourceConfig.resourceNames.split(',');

    for (let x=0; x < tableNames.length; x++){
        let tableName = tableNames[x];
        let metadataQuery = metadataQueryTemplate.replace("%TABLE_NAME%", tableName.trim());

        let metadataResultAll = await sequelizeDS.query(metadataQuery);
        //console.log(metadataResultAll);

        let metadataResult = metadataResultAll[0];

        let table = {
            id: Math.random(),
            name: tableName
        };

        let columns = [];
        metadataResult.forEach(metaColumn => {
            let size = 10;
            if (metaColumn.atttypid != 'integer' && metaColumn.atttypid != 'bigint' && metaColumn.atttypid.indexOf('timestamp') == -1){
                size = 255;
            }
            let column = {
                name: metaColumn.attname,
                columnType: metaColumn.atttypid,
                size: size
            };
            columns.push(column);
        });
        //console.log("table:" + tableName + " - columns:" + columns.length);
        table.columns = columns;
        tables.push(table);
    }
    res.send(null);
};

export { getList, getByDataSourceType, getByDataSourceTypeDsTables, getDataSourceTypeDsTablesDsColumns, post, postMetadata } ;
