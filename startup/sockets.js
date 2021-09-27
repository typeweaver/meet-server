module.exports = function (server) {
    const io = require("socket.io")(server);

    io.on("connection", socket => {
        socket.on("join-room", (roomId, userId) => {
            socket.join(roomId);
            socket.to(roomId).broadcast.emit("user-joined", userId);

            socket.on("disconnect", () => {
                socket.to(roomId.broadcast.emit("user-left", userId));
            });
        });
    });
};
