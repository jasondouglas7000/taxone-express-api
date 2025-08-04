import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const ScheduleLog = sequelize.define('ScheduleLog', {
    numLote: DataTypes.STRING,
    executionDate: DataTypes.STRING,
    errorMessage: DataTypes.STRING,
    status: DataTypes.STRING,
    integrationStatus: DataTypes.STRING,
},{
    tableName: 'ScheduleLog',
  }
);

export { ScheduleLog };