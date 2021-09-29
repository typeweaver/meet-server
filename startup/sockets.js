module.exports = function (server) {
    const io = require("socket.io")(server, {
        cors: {
            origin: "*"
        }
    });

    io.on("connection", socket => {
        socket.on("join-room", ({roomId, userId}) => {
            socket.join(roomId);
            socket.to(roomId).emit("user-joined", userId);

            socket.on("disconnect", () => {
                socket.to(roomId).emit("user-left", userId);
            });
        });
    });
};
