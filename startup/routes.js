const express = require("express");
const meeting = require("../routes/meetings");


module.exports = function (app) {
    app.use(express.json());
    app.use("/api/meetings", meeting);
}
