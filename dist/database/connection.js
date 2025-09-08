import { Sequelize } from 'sequelize';
const sequelize = new Sequelize('api_nodejs', 'root', 'Gu@te345', {
    host: 'localhost',
    dialect: 'mysql'
});
export default sequelize;
//# sourceMappingURL=connection.js.map