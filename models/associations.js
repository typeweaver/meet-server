const {Meeting} = require("./Meeting");
const {Participant} = require("./Participant");

module.exports = () => {
    Meeting.hasMany(Participant);
    Participant.belongsTo(Meeting);
};