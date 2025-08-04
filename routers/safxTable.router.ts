import express from 'express';
const { Express, Request, Response} = express;
let safxTable = express.Router();
import { sequelize, SAFXTable, SAFXColumn } from '../model/index.model.ts';
import { SAFXTablePage } from '../model.ts';
import { getList, getById, getIdSAFXColumns, put, putIdSAFXColumns } from '../controllers/safxTable.controller.ts';



safxTable.get("/", getList );

safxTable.get("/:id", getById );

safxTable.get("/:id/safxColumns", getIdSAFXColumns );

safxTable.put("/:id/dsTables/:dsTableId", put );

safxTable.put("/:id/safxColumns", putIdSAFXColumns);

export default safxTable;
