import express from "express";
import { client } from "@repo/db/client";


const app = express();

app.get("/", async (req, res) => {
    res.send("Hello World!");
});

app.post("/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = await client.user.create({
        data: {
            username,
            password
        }
    })


})

app.listen(3000, () => {
    console.log("Server started on port 3000");
})

