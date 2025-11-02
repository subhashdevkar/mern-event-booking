import React from "react";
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

const BookingModal = ({ open, onClose, event, onConfirm }) => {
  if (!event) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md font-poppins">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Book Your Seat
          </DialogTitle>
          <DialogDescription>
            Confirm your booking for{" "}
            <span className="font-medium text-gray-800">{event.name}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div>
            <Label htmlFor="seatCount">Seats</Label>
            <Input type="number" id="seatCount" />
          </div>
          <div>
            <p>Available Seats</p>
            <p>{event.totalSeats}</p>
          </div>
        </div>

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onConfirm(event._id);
              onClose();
            }}
          >
            Confirm Booking
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
