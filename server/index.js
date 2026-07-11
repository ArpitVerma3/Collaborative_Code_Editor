const express = require("express");
const app = express();
const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const userMap = {};
const connectedClients = (roomId) => {
  const clients = io.sockets.adapter.rooms.get(roomId);
  if (!clients) return [];
  return Array.from(clients).map((socketId) => {
    return {
      socketId,
      username: userMap[socketId],
    };
  });
};
io.on("connection", (socket) => {
  socket.on("join", ({ roomId, username }) => {
    userMap[socket.id] = username;
    socket.join(roomId);
    const clients = connectedClients(roomId);
    //new user is joined notification to all
    clients.forEach(({ socketId }) => {
      io.to(socketId).emit("joined", {
        clients,
        username,
        socketId: socket.id,
      });
    });
  });
  socket.on('code-change', ({roomId, code})=>{
    socket.in(roomId).emit("code-change", { code });
  });

  // socket.on("code-change", ({socketId, code})=>{
  //   io.to(socketId).emit("sync-code", {code});
  // });
  socket.on("disconnecting", () => {
    const rooms = [...socket.rooms];
    rooms.forEach((roomId) => {
      socket.in(roomId).emit("disconnected", {
        socketId: socket.id,
        username: userMap[socket.id],
      });
    });
    delete userMap[socket.id];
    socket.leave();
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log("Server is Running"));
