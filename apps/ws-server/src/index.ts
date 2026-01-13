import { WebSocketServer } from "ws";
import { client } from "@repo/db/client";

const server = new WebSocketServer({ port: 8080 });

let no = 1;

server.on("connection", async (socket) => {
    await client.user.create({
        data: {
            username: `pranav${no++}`,
            password: "pranav77"
        }
    })
    socket.send("Hi there you are connected to server")
});
