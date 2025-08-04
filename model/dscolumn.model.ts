import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const DSColumn = sequelize.define('DSColumn', {
	name: DataTypes.STRING,
	columnType: DataTypes.STRING,
	size: DataTypes.STRING,
},{
    tableName: 'DSColumn',
  }
);

export { DSColumn };