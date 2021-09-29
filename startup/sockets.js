const _ = require("lodash");
const {Meeting} = require("../models/Meeting");
const {Participant, validateParticipant} = require("../models/Participant");

module.exports = function (server) {
    const io = require("socket.io")(server, {
        cors: {
            origin: "*"
        }
    });

    io.on("connection", socket => {
        socket.on("join-room", async ({roomId, userId, username}) => {
            socket.join(roomId);

            try {
                const meeting = Meeting.findOne({
                    where: {id: roomId},
                });

                if (meeting) {
                    const {error} = validateParticipant({username: username, id: userId});
                    console.log(error);
                    if (error) socket.close()
                    else {
                        await Participant.create({username, id: userId, MeetingId: roomId});

                        const participants = await Participant.findAll({
                            where: {MeetingId: roomId}
                        });

                        io.in(roomId).emit("user-data", participants);
                        socket.to(roomId).emit("user-joined", userId);
                        socket.on("disconnect", () => {
                            socket.to(roomId).emit("user-left", userId);
                        });
                    }
                } else {
                    socket.close();
                }
            } catch (e) {
                console.error(e);
            }

        });
    });
};
