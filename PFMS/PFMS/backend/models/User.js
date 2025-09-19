import { DataTypes } from 'sequelize';
import sequelize from '../config/SQLconnection.js';

const User = sequelize.define('User', {
	id: {
		type : DataTypes.UUID,
		defaultValue : DataTypes.UUIDV4,
		allowNull : false,
		primaryKey : true,
	},
	fullName : {
		type : DataTypes.STRING,
		allowNull : false,
	},
	email : {
		type : DataTypes.STRING,
		allowNull : false,
		unique : true,
	},
	password : {
		type : DataTypes.STRING,
		allowNull : false,
	},
	currency : {
		type : DataTypes.STRING,
		allowNull : false,
		defaultValue : '₹',
	},
})

await User.sync();

export default User;


