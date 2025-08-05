import fs from 'fs';
import express from 'express';
const { Express, Request, Response} = express;
import QueryTypes from 'sequelize';
let scheduleLog = express();
import { sequelize, ScheduleLog, ScheduleLogIntergrationError } from '../model/index.model.ts';
import { Page } from '../model.ts';


const getStatistics = async (req: Request, res: Response) => {
    let schedulesReturns = [];
    let schedules = await sequelize.query("select status, count(*) quantity from ScheduleLog group by status");
    schedules = schedules[0];
    res.send(schedules);
};

const getList = async (req: Request, res: Response) => {
    let page = req.query.page;
    let size = req.query.size;
    let offset = page * size;
    let schedulesReturns = [];
    let { count, rows } = await ScheduleLog.findAndCountAll({where: {status: req.query.status}, offset: offset, limit: size});
    console.log(rows);
    let schedulesNew = [];
    
    for (let x=0; x < rows.length; x++){
        let schedule = rows[x];
        let scheduleNew = JSON.parse(JSON.stringify(schedule));
        let s = await schedule.getSchedule();
        scheduleNew.scheduleName = s.name; 
        schedulesNew.push(scheduleNew);
    }
    var sPage = new Page();
    sPage.content = schedulesNew;
    let pages = parseInt(count / size);
    if (count % size != 0){
        pages++;
    }
    sPage.totalPages = pages;
    res.send(sPage);
};

const getGetId = async (req: Request, res: Response) => {
    console.log("in /get/:id");
    let schedule = await ScheduleLog.findOne({where: {id: req.params.id}});
    let scheduleNew = JSON.parse(JSON.stringify(schedule));
    let s = await schedule.getSchedule();
    scheduleNew.scheduleName = s.name; 
    res.send(scheduleNew);
};

const getIdTaxOneErrors = async (req: Request, res: Response) => {
    let scheduleErrors = await ScheduleLogIntergrationError.findAll({include: [{ association : 'ScheduleLog', where: {id : req.params.id}}]});
    var sPage = new Page();
    sPage.content = scheduleErrors;
    sPage.totalPages = 1;
    res.send(sPage);
};

export { getStatistics, getList, getGetId, getIdTaxOneErrors };



/*
, {
        type: QueryTypes.SELECT,
        raw: true
    }
    */
