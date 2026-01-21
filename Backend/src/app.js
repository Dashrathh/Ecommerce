import express, { urlencoded } from "express";
import connectionDB from "./config/DB.js";
import userRouter from "./routes/user.routes.js";
import productRouter from "./routes/product.routes.js";
import CartRouter from "./routes/cart.routes.js";
import categorRouter from "./routes/category.routes.js";
const app = express();

app.use(express.json());
app.use(express.urlencoded());
const PORT = 3000;

//  DB
connectionDB();

// Router

app.use("/api/v1/user", userRouter);
app.use("/api/v1/product", productRouter);
app.use("/api/v1/cart", CartRouter);
app.use("/api/v1/category", categorRouter);

//  creating server
app.listen(PORT, () => {
  console.log("server running at 3000 port");
});
