import { DataTypes } from 'sequelize';
import sequelize from '../config/SQLconnection.js';

const Budget = sequelize.define('Budget', {
	id : {
		type : DataTypes.UUID,
		defaultValue : DataTypes.UUIDV4,
		allowNull : false,
		primaryKey : true,
	},
	monthlyBudget : {
		type : DataTypes.FLOAT,
		allowNull : false,
	},
	estimatedTaxes : {
		type : DataTypes.FLOAT,
		allowNull : false,
	},
	loanInstallments : {
		type : DataTypes.FLOAT,
		allowNull : false,
	},
	userId : {
		type : DataTypes.UUID,
		allowNull : false,
	}
});

Budget.sync();
export default Budget;
