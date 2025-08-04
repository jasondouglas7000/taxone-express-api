import express from 'express';
const { Express, Request, Response} = express;
let schedule = express();
import { SchedulePage } from '../model.ts';
import { getList, getById, getIdPerides, post, deleteSchedule } from '../controllers/schedule.controller.ts';

schedule.get("/", getList );

schedule.get("/:id", getById );

schedule.get("/:id/periodes", getIdPerides );

schedule.post("/", post );

schedule.delete("/:id", deleteSchedule);

export default schedule;
