import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const SAFXColumn = sequelize.define('SAFXColumn', {
	name: DataTypes.STRING,
	required: DataTypes.STRING,
	size: DataTypes.STRING,
	type: DataTypes.STRING
},{
    tableName: 'SAFXColumn',
  }
);

export { SAFXColumn };