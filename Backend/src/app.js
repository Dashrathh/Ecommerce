import mongoose from "mongoose";
import express, { urlencoded } from "express";
import connectionDB from "./config/DB.js";
import userRouter from "./routes/user.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded());
const PORT = 3000;

//  DB
connectionDB();

// Router

app.use("/api/user", userRouter);

//  creating server
app.listen(PORT, () => {
  console.log("server running at 3000 port");
});
