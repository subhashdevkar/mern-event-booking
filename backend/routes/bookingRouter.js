import express from "express";
import { getUserBookings } from "../controllers/bookingController.js";
import userAuth from "../middlewares/userAuth.js";

const bookingRouter = express.Router();
bookingRouter.get("/", userAuth, getUserBookings);

export default bookingRouter;
