import fs from 'fs';
import express from 'express';
const { Express, Request, Response} = express;
let upload = express.Router();
import { sequelize, Upload, SAFXTable, SAFXColumn } from '../model/index.model.ts';
import { UploadPage } from '../model.ts';

import { getList, post, deleteUpload } from '../controllers/upload.controller.ts';

upload.get("/", getList );

upload.post("/", post );

upload.delete("/:id", deleteUpload );



export default upload;
