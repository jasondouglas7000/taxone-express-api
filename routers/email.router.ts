import express from 'express';
const { Express, Request, Response} = express;
let email = express.Router();
import { sequelize, Email } from '../model/index.model.ts';
import { EmailPage } from '../model.ts';
import { getList, post, deleteEmail } from '../controllers/email.controller.ts';


email.get("/", getList );

email.post("/", post );

email.delete("/:id", deleteEmail );

export default email;
