const Joi = require("joi");
const {Sequelize} = require("sequelize");
const sequelize = require("../startup/sequelize").getORM();

const Participant = sequelize.define("Participant", {
    id: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true
    },
    username: {
        type: Sequelize.STRING,
        allowNull: false
    }
});

function validateParticipant(participant) {
    const schema = Joi.object({
        id: Joi.string().required(),
        username: Joi.string().required()
    });

    return schema.validate(participant);
}

exports.Participant = Participant;
exports.validateParticipant = validateParticipant;
