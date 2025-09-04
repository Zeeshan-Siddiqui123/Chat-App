import express from "express";
import { Server } from "socket.io";
import { createServer } from "http"

const PORT = 3000
const app = express();
const server = new createServer(app);

const io = new Server(server, {
    cors:{
        origin: "http://localhost:5173",
        credentials: true,
    }
})

app.get("/", (req, res) => {
  res.send("Hello World");
});

io.on("connection", (socket) => {
    console.log("User Connected", socket.id);
    socket.on("message", (data) => {
        console.log(data)
        socket.broadcast.emit("recieved-message", data)
    })
    socket.on("disconnect", () => {
        console.log("User Disconnected", socket.id)
    })
})

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
