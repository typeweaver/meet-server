require("dotenv").config();
const express = require("express");
const app = express();
const server = require("http").Server(app);

const logger = require("./startup/logger");
require("./startup/logging")();
require("./startup/sequelize").initORM();
require("./startup/cors")(app);
require("./startup/routes")(app);
require("./startup/sockets")(server);

const port = process.env.PORT || 5000;
server.listen(port, () =>
    logger.info(`Listening on port ${port}...`)
);
