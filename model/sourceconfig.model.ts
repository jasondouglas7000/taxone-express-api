import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const SourceConfig = sequelize.define('SourceConfig', {
	dataSourceType: DataTypes.STRING,
	url: DataTypes.STRING,
	resourceNames: DataTypes.STRING,
	username: DataTypes.STRING,
	password: DataTypes.STRING,
},{
    tableName: 'SourceConfig',
  }
);

export { SourceConfig };