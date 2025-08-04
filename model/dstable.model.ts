import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const DSTable = sequelize.define('DSTable', {
	name: DataTypes.STRING,
},{
    tableName: 'DSTable',
  }
);

export { DSTable };