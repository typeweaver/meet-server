require("express-async-errors"); // wraps code in try and catch blocks

module.exports = function () {
    // uncaught exceptions & unhandled rejections -> terminate process (process can be in an unclean state)

    // unhandled rejections
    process.on("unhandledRejection", (ex) => {
        throw ex; // -> throw uncaught exception, so winston can catch that
    });
};
