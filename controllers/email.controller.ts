import express from 'express';
const { Express, Request, Response} = express;
import { sequelize, Email } from '../model/index.model.ts';
import { EmailPage } from '../model.ts';



const getList  = async (req: Request, res: Response) => {
    console.log("in ");
    let emails = await Email.findAll();
    var ePage = new EmailPage();
    ePage.content = emails;
    ePage.totalPages = 1;
    res.send(ePage);
};

const post = async (req: Request, res: Response) => {
    let emails = req.body as Array;
    for(var x=0; x < emails.length; x++){
        let email = emails[x];
        //let { id, email, type } =;
        console.log("id:" + email.id + " - email:" + email.email + " - type:" + email.type);
        const c1 = await Email.upsert(email);
    }
    res.append("Content-Type", "text/plain");
    res.send(null);
};

const deleteEmail = async (req: Request, res: Response) => {
    await sequelize.query("delete from Email where id = " + req.params.id);
    res.send(null);
};


export { getList, post, deleteEmail } ;
