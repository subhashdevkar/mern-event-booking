import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "event",
      required: true,
    },
    seatsBooked: {
      type: Number,
      required: true,
      min: 1,
    },
    bookingTime: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const bookingModel = mongoose.model("booking", bookingSchema);

export default bookingModel;
