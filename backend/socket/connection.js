import { Server } from "socket.io";
import { socketAuthMiddleware } from "./socketAuthMiddleware.js";
import eventModel from "../models/eventModel.js";
import bookingModel from "../models/bookingModel.js";

export const setupSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: "*" },
  });
  io.use(socketAuthMiddleware);

  io.on("connection", (socket) => {
    console.log("User connect", socket.id);
    socket.on("joinEvent", async ({ eventId }, callbackFn) => {
      socket.join(`event_${eventId}`);
      console.log("Event", eventId);
      const event = await eventModel.findById(eventId);
      callbackFn({ availableSeats: event.totalSeats - event.bookedSeats });
    });

    socket.on("leaveEvent", (eventId) => {
      socket.leave(`event_${eventId}`);
    });

    socket.on("bookEvent", async ({ eventId, seatsBooked }, callbackFn) => {
      try {
        const seatBook = Number(seatsBooked);
        const userId = socket.user.id;
        console.log("event", eventId);
        const event = await eventModel.findById(eventId);
        console.log("event", event.toJSON());
        if (!event) {
          return callbackFn({ success: false, message: "Event not found." });
        }

        const totalBookedSeats = event.bookedSeats + seatBook;
        if (totalBookedSeats > event.totalSeats) {
          return callbackFn({
            success: false,
            message: "Not enough seats available.",
          });
        }

        const booking = new bookingModel({
          userId,
          eventId,
          seatsBooked: seatBook,
        });
        await booking.save();
        const availableSeats = event.totalSeats - totalBookedSeats;
        event.bookedSeats += seatBook;
        await event.save();

        socket.to(`event_${eventId}`).emit("seatUpdate", {
          availableSeats,
        });

        callbackFn({
          success: true,
          message: "Booking successful!",
          booking,
        });
      } catch (error) {
        console.error("er", error);
        callbackFn({
          success: false,
          message: "Server error",
          error: error.message,
        });
      }
    });
  });
};
