const logger = require("./logger");
const {Sequelize} = require("sequelize");

let sequelize;

module.exports = {
    initORM: async () => {
        sequelize = new Sequelize(
            process.env.mySql_database,
            process.env.mySql_user,
            process.env.mySql_password,
            {
                host: process.env.mySql_host,
                dialect: "mysql",
                logging: false
            });

        try {
            await sequelize.authenticate();
            logger.info('Connection has been established successfully.');
        } catch (error) {
            logger.info('Unable to connect to the database:', error);
        }

        require("../models/associations")();
        await sequelize.sync({
            // force: true,
            // alter: true
        });
    },
    getORM: () => {
        return sequelize;
    }
};
