import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const SAFXTable = sequelize.define('SAFXTable', {
	name: DataTypes.STRING,
	description: DataTypes.STRING
},{
    tableName: 'SAFXTable',
  }
);


export { SAFXTable };