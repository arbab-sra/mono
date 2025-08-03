import { WebSocketServer, WebSocket } from "ws";
import { client } from "@repo/database/client";
const wss = new WebSocketServer({
  port: 3002,
});
wss.on("connection", (socket: WebSocket) => {
  socket.on("message", async(data: Buffer) => {
    const parsdata = JSON.parse(data.toString());
    await client.user.create({
      data: {
        name: parsdata.name,
        email: parsdata.email,
        password: parsdata.password,
      },
    });
    
  });
  socket.emit("u are connect successfully");
});
