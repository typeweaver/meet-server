const express = require("express");
const router = express.Router();
const {v4: uuid4} = require("uuid");

router.get("/", (req, res) => {
    res.send({meetingId: uuid4()})
});

module.exports = router;
