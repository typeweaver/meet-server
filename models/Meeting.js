const {Sequelize} = require("sequelize");
const sequelize = require("../startup/sequelize").getORM();

const Meeting = sequelize.define("Meeting", {
    id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
        primaryKey: true
    }
});

exports.Meeting = Meeting;
