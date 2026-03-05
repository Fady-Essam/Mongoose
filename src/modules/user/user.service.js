import { UserModel } from "../../DB/model/index.js";
export const findAllUsers = async () => {
  const users = await UserModel.find({
    gender: "female",
    freezed: true,
  }).select("gender firstName lastName email -_id");
  return users;
};

export const findOneUser = async (id) => {
  const user = await UserModel.findById(id);
  return user;
};
