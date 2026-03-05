import mongoose from "mongoose";
import { DB_HOST } from "../../config/config.service.js";
import { UserModel } from "./model/user.model.js";

async function authenticateDB() {
  try {
    await mongoose.connect(DB_HOST, { serverSelectionTimeoutMS: 30000 });
    await UserModel.syncIndexes(); //Sync Unique Columns to be indexed
    console.log("DB connected successfully! ✅");
  } catch (error) {
    console.log("DB Connection Failed! " + error);
  }
}
export default authenticateDB;
