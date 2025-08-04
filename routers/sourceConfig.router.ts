import express from 'express';
const { Express, Request, Response} = express;
let sourceConfig = express.Router();
import { sequelize, SourceConfig, DSTable, DSColumn } from '../model/index.model.ts';
import { DSColumnPage } from '../model.ts';
import { Sequelize } from 'sequelize';

import { getList, getByDataSourceType, getByDataSourceTypeDsTables, getDataSourceTypeDsTablesDsColumns, post, postMetadata } from '../controllers/sourceConfig.controller.ts';

const postgresPrefix = 'postgres://';
const metadataQueryTemplate = "SELECT attname, atttypid::regtype FROM pg_attribute p, pg_class c where p.attrelid =  c.oid and relname = '%TABLE_NAME%' and atttypid::regtype not in ('oid','cid', 'xid', 'tid') order by atttypid"

sourceConfig.get("/", getList );

sourceConfig.get("/:dataSourceType", getByDataSourceType );

sourceConfig.get("/:dataSourceType/dsTables", getByDataSourceTypeDsTables );

sourceConfig.get("/:dataSourceType/dsTables/:dsTableId/dsColumns",  getDataSourceTypeDsTablesDsColumns );

sourceConfig.post("/:dataSourceType", post );


sourceConfig.post("/:dataSourceType/metadata",  postMetadata );

export default sourceConfig;
