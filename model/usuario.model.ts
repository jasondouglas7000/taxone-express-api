import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const Usuario = sequelize.define('Usuario', {
	username: DataTypes.STRING,
	password: DataTypes.STRING,
},{
    tableName: 'Usuario',
  }
);

export { Usuario };
