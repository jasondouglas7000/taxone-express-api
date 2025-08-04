import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const Schedule = sequelize.define('Schedule', {
	name: DataTypes.STRING,
	userName: DataTypes.STRING,
	status: DataTypes.STRING,
	days: DataTypes.STRING,
	hours: DataTypes.STRING,
},{
    tableName: 'Schedule',
  }
);

export { Schedule };