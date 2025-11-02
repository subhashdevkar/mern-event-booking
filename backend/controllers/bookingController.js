import bookingModel from "../models/bookingModel.js";
import eventModel from "../models/eventModel.js";

export const createBooking = async (req, res) => {
  try {
    const { userId, eventId, seatsBooked } = req.body;

    if (!userId || !eventId || !seatsBooked) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const event = await eventModel.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found." });
    }

    if (event.bookedSeats + seatsBooked > event.totalSeats) {
      return res.status(400).json({ message: "Not enough seats available." });
    }

    const booking = new bookingModel({
      userId,
      eventId,
      seatsBooked,
    });
    await booking.save();

    event.bookedSeats += seatsBooked;
    await event.save();

    res
      .status(201)
      .json({ success: true, message: "Booking successful!", booking });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    const bookings = await bookingModel.find({ userId }).populate("eventId");
    res
      .status(200)
      .json({ success: true, message: "Booking fetch successfully", bookings });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};
