import express from 'express';
const { Express, Request, Response} = express;
import { sequelize, SAFXTable, SAFXColumn } from '../model/index.model.ts';
import { SAFXTablePage } from '../model.ts';

const getList = async (req: Request, res: Response) => {
    let page = req.query.page;
    let size = req.query.size;
    let offset = page * size;
    let { count , rows } = await SAFXTable.findAndCountAll({include: [{ association : 'DSTable'}], offset: offset, limit: size});
    let safxTables = rows;
    let safxTablesNew = [];
    for (let x=0; x < safxTables.length; x++){
        let safxTable = safxTables[x];
        let dsTable = safxTable.DSTable;
        let safxTableNew = JSON.parse(JSON.stringify(safxTable));
        if (dsTable){
            safxTableNew.dsTableId = dsTable.id;
            safxTableNew.dsTableName = dsTable.name;
        }
        safxTablesNew.push(safxTableNew);
    }
    var sPage = new SAFXTablePage();
    sPage.content = safxTablesNew;
    let pages = parseInt(count / size);
    if (count % size != 0){
        pages++;
    }
    sPage.totalPages = pages;
    res.send(sPage);
};

const getById = async (req: Request, res: Response) => {
    console.log("in ");
    let safxTable = await SAFXTable.findOne({where: {id : req.params.id}, include: [{ association : 'DSTable'}]});
    let safxTableNew = JSON.parse(JSON.stringify(safxTable));
    let dsTable = safxTable.DSTable;
    if (dsTable){
        safxTableNew.dsTableId = dsTable.id;
        safxTableNew.dsTableName = dsTable.name;
    }
    res.send(safxTableNew);
};

const getIdSAFXColumns = async (req: Request, res: Response) => {
    console.log("in ");
    let safxColumns = await SAFXColumn.findAll({include: [{ association : 'SAFXTable', where: {id : req.params.id}}, { association : 'DSColumn'}]});
    let safxColumnsNew = [];
    for (let x=0; x < safxColumns.length; x++){
        let safxColumn = safxColumns[x];
        let safxColumnNew = JSON.parse(JSON.stringify(safxColumn));
        safxColumnNew.required = safxColumnNew.required == '1' ?  true : false;
        let dsColumn = safxColumnNew.DSColumn;
        if (dsColumn){
            safxColumnNew.dsColumnId = dsColumn.id;
            safxColumnNew.dsColumnName = dsColumn.name;
        }
        safxColumnsNew.push(safxColumnNew);
    }
    res.send(safxColumnsNew);
};

const put = async (req: Request, res: Response) => {
    await sequelize.query("update SAFXTable set DSTableId = " + req.params.dsTableId + " where id = " + req.params.id);
    res.send(null);
};

const putIdSAFXColumns = async (req: Request, res: Response) => {
    console.log("in ");
    let safxColumns = req.body as Array;
    for (let x=0; x < safxColumns.length; x++) {
        let safxColumn = safxColumns[x];
        await sequelize.query("update SAFXColumn set DSColumnId = " + safxColumn.dsColumnId + " where id = " + safxColumn.id);
    }
    res.send(null);
};

export { getList, getById, getIdSAFXColumns, put, putIdSAFXColumns } ;
