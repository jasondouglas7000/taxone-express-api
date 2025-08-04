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
    console.log("in ");
    let dsColumns = await DSColumn.findAll({include: [{ association : 'DSTable', where: {id : req.params.id}}]});
    let dsPage = new DSColumnPage();
    dsPage.content = dsColumns;
    dsPage.totalPages = 1;
    res.send(dsPage);
};

export { getSimple, getById, getByIdDsColumns};
