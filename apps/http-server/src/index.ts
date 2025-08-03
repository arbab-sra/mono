import express from "express";
import { client } from "@repo/database/client";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "server is running perfectly" });
});
app.post("/create", async (req, res) => {
    console.log(req.body);
  await client.user.create({
    data: {
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
    },
  });
  res.send("all good save detail in db")
});
app.listen(3001, () => console.log("server is running on port 3001"));
