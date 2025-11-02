import express from "express";

const bookingRouter = express.Router();

bookingRouter.post("/create", createBooking);
bookingRouter.get("/user/:userId", getUserBookings);

export default bookingRouter;
