import express from 'express';
const { Express, Request, Response} = express;
let schedule = express();
import { sequelize, Schedule, SAFXTable, Criteria, SAFXColumn } from '../model/index.model.ts';
import { SchedulePage } from '../model.ts';

const getList = async (req: Request, res: Response) => {
    let page = req.query.page;
    let size = req.query.size;
    let offset = page * size;
    let { count, rows } = await Schedule.findAndCountAll({offset: offset, limit: size});
    let sPage = new SchedulePage();
    sPage.content = rows;
    let pages = parseInt(count / size);
    if (count % size != 0){
        pages++;
    }
    sPage.totalPages = pages;
    res.send(sPage);
};

const getById = async (req: Request, res: Response) => {
    let schedule = await Schedule.findOne({where: {id : req.params.id}, include: [{ association : 'SAFXTables'}]});

    let scheduleNew = JSON.parse(JSON.stringify(schedule));
    if (scheduleNew.SAFXTables.length > 0){
        scheduleNew.safxTables = scheduleNew.SAFXTables;
    }

    //There is some problems with include in findOne association with Criterias
    let cs = await Criteria.findAll({include: [{ association : 'Schedule', where: {id : schedule.id}}, {association : 'SAFXColumn'}]});
    if (cs.length > 0){
        let csList = [];
        for (let x=0; x < cs.length; x++){
            let c = JSON.parse(JSON.stringify(cs[x]));
            console.log("c");
            console.log(c);
            c.safxColumn = c.SAFXColumn;
            c.safxColumn.safxTable = await SAFXTable.findByPk(c.safxColumn.SAFXTableId);
            csList.push(c);
        }
        scheduleNew.criterias = csList;
    }
    //console.log(scheduleNew.criterias);
    res.send(scheduleNew);
};

const getIdPerides = async (req: Request, res: Response) => {
    let schedule = await Schedule.findByPk(req.params.id);
    res.send(schedule);
};


const post = async (req: Request, res: Response) => {
    let scheduleDTO = req.body;
    let scheduleId = null;
    let schedule = null;
    let safxTablesOriginal = [];
    let criteriasOriginal = [];
    if (scheduleDTO.id){
        //Get the old associations
        scheduleId = scheduleDTO.id;
        await Schedule.update(scheduleDTO, {where: {id : scheduleDTO.id}});
        schedule = await Schedule.findOne({where: {id : scheduleDTO.id}, include: [{ association : 'SAFXTables'}]});
        let safxTablesOriginalLocal = await schedule.getSAFXTables();
        console.log(safxTablesOriginalLocal);
        safxTablesOriginalLocal.forEach(sold => {
            safxTablesOriginal.push(sold.id);
        });
        //safxTablesOriginal = safxTablesOriginal.map((s) => s.id);
        let cs = await Criteria.findAll({include: [{ association : 'Schedule', where: {id : scheduleDTO.id}}]});
        criteriasOriginal = cs.map(c => c.id);
    }else{
        schedule = await Schedule.create(scheduleDTO);
        scheduleId = schedule.id;
    }
    for (let x=0; x < scheduleDTO.safxTables.length; x++){
        let safxTable = scheduleDTO.safxTables[x];
        let safxTableIdx = safxTablesOriginal.indexOf(safxTable.id);
        if (safxTableIdx != -1){
            safxTablesOriginal.splice(safxTableIdx, 1);
        }else{
            let safx = await SAFXTable.findByPk(safxTable.id);
            schedule.addSAFXTable(safx);
        }
    }
    
    for (let x=0; x < scheduleDTO.criterias.length; x++){
        let criteria = scheduleDTO.criterias[x];
        console.log("criteria");
        console.log(criteria);
        if (criteria.id != null){
            console.log("in find");
            let safxColumn = await SAFXColumn.findByPk(criteria.safxColumn.id);
            let criteriaM = await Criteria.findByPk(criteria.id);
            criteriaM.setSAFXColumn(safxColumn);
            schedule.addCriteria(criteriaM);
            let criteriaIdx = criteriasOriginal.indexOf(criteria.id);
            if (criteriaIdx != -1){
                criteriasOriginal.splice(criteriaIdx, 1);   
            }
        }else{
            console.log("in create");
            let safxColumn = await SAFXColumn.findByPk(criteria.safxColumn.id);
            let criteriaM = await Criteria.create(criteria);
            criteriaM.setSAFXColumn(safxColumn);
            schedule.addCriteria(criteriaM);
        }
    }
    
    //delete removed safxTables
    for (let x=0; x < safxTablesOriginal.length; x++){
        let safxTableOriginal = safxTablesOriginal[x];
        await sequelize.query("delete from ScheduleSAFXTable where safxTableId = " + safxTableOriginal);
    }
    //delete removed safxTables
    for (let x=0; x < criteriasOriginal.length; x++){
        let criteriaOriginal = criteriasOriginal[x];
        await sequelize.query("delete from Criteria where id = " + criteriaOriginal);
    }

    res.send(null);
};

const deleteSchedule = async (req: Request, res: Response) => {
    await Schedule.destroy({where: {id : req.params.id}});//, include: [{ association : 'SAFXTable'}]});
    res.send(null);
};


export { getList, getById, getIdPerides, post, deleteSchedule } ;
