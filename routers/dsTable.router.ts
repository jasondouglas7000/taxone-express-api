import express from 'express';
const { Express, Request, Response} = express;
let dsTable = express();
import { sequelize, DSTable, DSColumn } from '../model/index.model.ts';
import  { getSimple, getById, getByIdDsColumns } from '../controllers/dsTable.controller.ts';
import { DSColumnPage } from '../model.ts';

dsTable.get("/", getSimple );

dsTable.get("/:id", getById );

dsTable.get("/:id/dsColumns", getByIdDsColumns);

export default dsTable;
