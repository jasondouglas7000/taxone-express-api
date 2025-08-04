import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const ScheduleLogIntergrationError = sequelize.define('ScheduleLogIntergrationError', {
    numeroReg: DataTypes.NUMERIC,
    codigoErro: DataTypes.STRING,
    descricaoErro: DataTypes.STRING,
    nomeCampo: DataTypes.STRING,
    chaveRegistro: DataTypes.STRING,
},{
    tableName: 'ScheduleLogIntergrationError',
  }
);

export { ScheduleLogIntergrationError };