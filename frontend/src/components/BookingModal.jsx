import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { connectSocket } from "@/services/socketConnect";
import { toast } from "sonner";

const BookingModal = ({ open, onClose, event, onConfirm }) => {
  const [availableSeats, setAvailableSeats] = useState(0);
  const [bookedSeats, setBookedSeats] = useState(0);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!event?.id) return;

    const socket = connectSocket();
    setSocket(socket);

    socket.on("connection", () => {
      console.log("Connected to socket server:", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.error("Connection error:", err.message);
    });

    socket.emit("joinEvent", { eventId: event.id }, ({ availableSeats }) => {
      setAvailableSeats(availableSeats);
      console.log("CB for joinEvent", availableSeats);
    });

    socket.on("seatUpdate", ({ availableSeats }) => {
      setAvailableSeats(availableSeats);
      console.log("CB for seatUpdated", availableSeats);
    });

    return () => {
      socket.emit("leaveEvent", { eventId: event.id });
      socket.disconnect();
    };
  }, [event?.id]);

  const onSubmit = () => {
    if (!bookedSeats || bookedSeats <= 0) {
      toast.error("Please enter a valid number of seats.");
      return;
    }

    socket.emit(
      "bookEvent",
      { eventId: event.id, seatsBooked: bookedSeats },
      (response) => {
        if (response.success) {
          toast.success(response.message);
          onClose();
          onConfirm();
        } else {
          toast.error(response.message);
        }
      }
    );
  };

  if (!event) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md font-poppins p-6 rounded-2xl shadow-lg border border-gray-200">
        <DialogHeader className="border-b pb-3">
          <DialogTitle className="text-xl font-semibold text-gray-800">
            Book Your Seat
          </DialogTitle>
          <DialogDescription className="text-gray-500 mt-1">
            Confirm your booking for{" "}
            <span className="font-medium text-gray-700">{event.name}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 mt-5">
          <div>
            <Label htmlFor="seatCount" className="text-gray-700">
              Number of Seats
            </Label>
            <Input
              type="number"
              id="seatCount"
              className="mt-1 border-gray-300 focus:ring-2 focus:ring-blue-500"
              value={bookedSeats}
              onChange={(e) => setBookedSeats(Math.max(e.target.value, 0))}
              placeholder="Enter number of seats"
              min="1"
            />
          </div>

          <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md border border-gray-200">
            <p className="text-gray-700 font-medium">Available Seats</p>
            <span className="text-lg font-semibold text-blue-600">
              {availableSeats}
            </span>
          </div>
        </div>

        <DialogFooter className="mt-6 flex justify-end gap-3 border-t pt-4">
          <Button variant="outline" onClick={onClose} className="px-5">
            Cancel
          </Button>
          <Button
            onClick={onSubmit}
            className="px-5 bg-blue-600 hover:bg-blue-700"
          >
            Confirm Booking
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
