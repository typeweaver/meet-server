const express = require("express");
const router = express.Router();
const {Meeting} = require("../models/Meeting");

router.get("/", async (req, res) => {
    const meeting = await Meeting.create({});
    res.send(meeting);
});

module.exports = router;
