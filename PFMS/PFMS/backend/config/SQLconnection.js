import { Sequelize } from "sequelize";

const sequelize = new Sequelize('PFMS_DB', 'root', '8295298616', {
	host: 'localhost',
	dialect: 'mysql'
});

export default sequelize;

