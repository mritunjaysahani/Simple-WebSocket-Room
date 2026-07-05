import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let usercount = 0;
let allSocket = [];
wss.on("connection", (socket) => {
    allSocket.push(socket);
    usercount += 1;
    socket.send(`user connected : ${usercount}`);
    socket.on("message", (event) => {
        for (let i = 0; i < allSocket.length; i++) {
            const s = allSocket[i];
            s.send(`sent from the server : ${event.toString()}`);
        }
    });
});
