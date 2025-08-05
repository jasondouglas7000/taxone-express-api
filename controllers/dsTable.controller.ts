import express from 'express';
const { Request, Response} = express;
import { sequelize, DSTable, DSColumn } from '../model/index.model.ts';
import { DSColumnPage } from '../model.ts';


const getSimple = async (req: Request, res: Response) => {
    console.log("in ");
    let dsTables = await DSTable.findAll();
    res.send(dsTables);
};

const getById = async (req: Request, res: Response) => {
    let dsTable = await DSTable.findByPk(req.params.id);
    res.send(dsTable);
};

const getByIdDsColumns = async (req: Request, res: Response) => {
    let page = req.query.page;
    let size = req.query.size;
    let offset = page * size;
    let { count, rows } = await DSColumn.findAndCountAll({include: [{ association : 'DSTable', where: {id : req.params.id}}], offset: offset, limit: size});
    let dsPage = new DSColumnPage();
    dsPage.content = rows;
    let pages = parseInt(count / size);
    if (count % size != 0){
        pages++;
    }
    dsPage.totalPages = pages;
    res.send(dsPage);
};

export { getSimple, getById, getByIdDsColumns};
