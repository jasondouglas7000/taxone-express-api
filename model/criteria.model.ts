import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const Criteria = sequelize.define('Criteria', {
	operator: DataTypes.STRING,
	value: DataTypes.STRING,
	additionalValue: DataTypes.STRING,
},{
    tableName: 'Criteria',
  }
);

export { Criteria };
