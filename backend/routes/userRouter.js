import express from "express";
import { validateFields } from "../middlewares/validation.js";
import { login, register } from "../controllers/userController.js";
const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", validateFields(["email", "password"]), login);

export default userRouter;
