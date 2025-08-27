const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app); //we needed to create the server bcos we can not directly connect express and socket

const io = new Server(server); //here we created the socket io server using http server

//Socket.io

io.on("connection", (socket) => {
  //this socket is basically the user and it keeps all info of user
  socket.on("user-message", (message) => {
    //this means frontend sent a thing named user-message, from this take out the message
    //console.log("a new user-message:", message)
    io.emit("message", message); //io.emit means send the message to every connection, "message" is the name and message is the actual message inside "message"
  });
}); //this func basically means that whenever a new socket connection is created, pass the socket(user) in the arrow function

app.use(express.static(path.resolve("./public")));

app.get("/", (req, res) => {
  res.sendFile("./public/index.html");
});

server.listen(9000, () => {
  console.log("Server started at 9000");
});
