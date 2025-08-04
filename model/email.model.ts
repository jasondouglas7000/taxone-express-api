import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const Email = sequelize.define('Email', {
   email: DataTypes.STRING,
   type: DataTypes.STRING,
},{
    tableName: 'Email',
  }
);


export { Email };