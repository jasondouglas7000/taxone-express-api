import { DataTypes } from 'sequelize';
import { sequelize } from '../database.ts';

const Upload = sequelize.define('Upload', {
	fileName: DataTypes.STRING,
	layoutVersion: DataTypes.STRING,
	creationDate: DataTypes.STRING,
	userName: DataTypes.STRING,
	status: DataTypes.STRING,
},{
    tableName: 'Upload',
  }
);

export { Upload };