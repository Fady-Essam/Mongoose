import mongoose from "mongoose";
import { UserModel } from "../../DB/model/user.model.js";

export const signup = async (inputs) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const user = await UserModel.insertMany(inputs.users, {
      session,
      ordered: true,
    });
    await session.commitTransaction();
    return user;
  } catch (error) {
    if (session.inTransaction()) await session.abortTransaction();
    throw error;
  } finally {
    await session.endSession();
  }
};
