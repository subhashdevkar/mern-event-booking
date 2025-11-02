import express from "express";
import { getUserBookings } from "../controllers/bookingController.js";
import userAuth from "../middlewares/userAuth.js";

const bookingRouter = express.Router();
bookingRouter.get("/user/:userId", userAuth, getUserBookings);

export default bookingRouter;
