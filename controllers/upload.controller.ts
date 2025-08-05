import fs from 'fs';
import express from 'express';
const { Express, Request, Response} = express;
import { sequelize, Upload, SAFXTable, SAFXColumn } from '../model/index.model.ts';
import { UploadPage } from '../model.ts';
import { parseXls } from '../util/excel-helper.ts';

const getList = async (req: Request, res: Response) => {
    let page = req.query.page;
    let size = req.query.size;
    let offset = page * size;    
    let { count, rows } = await Upload.findAndCountAll({offset: offset, limit: size});
    var ePage = new UploadPage();
    ePage.content = rows;
    let pages = parseInt(count / size);
    if (count % size != 0){
        pages++;
    }
    ePage.totalPages = pages;
    res.send(ePage);
};

const post = async (req: Request, res: Response) => {
    let file = req.files.file;
    console.log('file');
    console.log(file);
    let safxTables = parseXls(file.path);
    console.log("safxTables.length:" + safxTables.length);

    for (let x=0; x < safxTables.length; x++){
        let safxTableUpload = safxTables[x];
        let safxTable = await SAFXTable.findOne({where: {name: safxTableUpload.tableName }});
        if (!safxTable){
            await SAFXTable.create({name: safxTableUpload.tableName});
            safxTable = await SAFXTable.findOne({where: {name: safxTableUpload.tableName }});
            
            let safxColumns = [];
            let safxColumnsUpload = safxTableUpload.fields;
            for (let y=0; y < safxColumnsUpload.length; y++){
                let safxColumnUpdate = safxColumnsUpload[y];
                let safxColumn = await SAFXColumn.create({name: safxColumnUpdate.columnName, 
                    required: safxColumnUpdate.required, 
                    size: safxColumnUpdate.size, 
                    type: safxColumnUpdate.type});
                safxColumns.push(safxColumn);
            }
            safxTable.addSAFXColumns(safxColumns);
        }
    }

    let upload = {
        fileName: file.originalFilename,
        layoutVersion: req.body.layoutVersion,
        creationDate: new Date() + "",
        userName: 'jason',
        status: 'ACTIVE'
    }

    const c1 = await Upload.create(upload);
    res.send(null);
};

const deleteUpload = async (req: Request, res: Response) => {
    await sequelize.query("delete from Upload where id = " + req.params.id);
    res.send(null);
};

export { getList, post, deleteUpload };
