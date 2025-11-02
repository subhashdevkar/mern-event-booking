import bookingModel from "../models/bookingModel.js";

export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id;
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
