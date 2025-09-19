import { DataTypes } from 'sequelize';
import sequelize from '../config/SQLconnection.js';

const Transaction = sequelize.define('Transaction', {
	id : {
		type : DataTypes.UUID,
		defaultValue : DataTypes.UUIDV4,
		allowNull : false,
		primaryKey : true,
	},
	amount : {
		type : DataTypes.FLOAT,
	},
	type : {
		type : DataTypes.STRING,
		allowNull : false,
	},
	date : {
		type : DataTypes.DATE,
		allowNull : false,
	},
	category : {
		type : DataTypes.STRING,
		allowNull : false,
	},
	description : {
		type : DataTypes.STRING,
		allowNull : false,
	},
	userId : {
		type : DataTypes.UUID,
		allowNull : false,
	}
});	

Transaction.sync();

export default Transaction;
