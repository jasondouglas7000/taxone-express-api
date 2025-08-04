import fs from 'fs';
import express from 'express';
const { Express, Request, Response} = express;
let scheduleLog = express();
import { Page } from '../model.ts';

import { getStatistics, getList, getGetId, getIdTaxOneErrors } from '../controllers/scheduleLog.controller.ts';


scheduleLog.get("/statistics", getStatistics );

scheduleLog.get("/list", getList );

scheduleLog.get("/get/:id", getGetId );

scheduleLog.get("/:id/taxOneErrors", getIdTaxOneErrors);

export default scheduleLog;
