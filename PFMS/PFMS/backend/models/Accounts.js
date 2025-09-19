import { DataTypes } from 'sequelize';
import sequelize from '../config/SQLconnection.js';

const Account = sequelize.define('Account', {
	id : {
		type : DataTypes.UUID,
		defaultValue : DataTypes.UUIDV4,
		allowNull : false,
		primaryKey : true,
	},
	accountName : {
		type : DataTypes.STRING,
		allowNull : false,
	},
	bank : {
		type : DataTypes.STRING,
		allowNull : false,
	},
	accountNumber : {
			type : DataTypes.STRING,
			allowNull : false,		
	},
	otherDetails : {
		type : DataTypes.STRING,
	},
	userId : {
		type : DataTypes.UUID,
		allowNull : false,
	},	
});

Account.sync();

export default Account;
