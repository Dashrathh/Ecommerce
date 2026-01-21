import mongoose from "mongoose";
import dotenv from "dotenv";
import "dotenv/config";
// dotenv.config();

const connectionDB = async () => {
  try {
    const connect = await mongoose.connect(`${process.env.MONGODB_URL}`);
    console.log("mongo db connect successfully");
  } catch (error) {
    console.log("error while connect mongo db ", error.message);
  }
};
export default connectionDB;
