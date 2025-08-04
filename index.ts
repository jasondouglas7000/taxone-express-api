import dotenv from "dotenv";
import express from 'express';
import cors from 'cors';
import formData from 'express-form-data';
import os from 'os'

import email from './routers/email.router.ts';
import safxTable from './routers/safxTable.router.ts';
import dsTable from './routers/dsTable.router.ts';
import sourceConfig from './routers/sourceConfig.router.ts';
import schedule from './routers/schedule.router.ts';
import upload from './routers/upload.router.ts';
import scheduleLog from './routers/scheduleLog.router.ts';

const app = express();
const port = 3000;


const options = {
  uploadDir: os.tmpdir(),
  autoClean: true
};

dotenv.config();
app.use(cors());
app.use(express.json()) // for parsing application/json

app.use(formData.parse(options));

app.use("/emails", email);
app.use("/safxTables", safxTable);
app.use("/dsTables", dsTable);
app.use("/dataSourceConfigs", sourceConfig);
app.use("/schedules", schedule);
app.use("/uploads", upload);
app.use("/schedulelogs", scheduleLog);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});


