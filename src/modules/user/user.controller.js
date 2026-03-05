import { Router } from "express";
import { findAllUsers, findOneUser } from "./user.service.js";
const router = Router();

router.get("/", async (req, res, next) => {
  const result = await findAllUsers();
  return res.status(200).json({ message: "Profiles", result });
});

router.get("/:userId", async (req, res, next) => {
  const result = await findOneUser(req.params.userId);
  return res.status(200).json({ message: "Profile", result });
});
export default router;
