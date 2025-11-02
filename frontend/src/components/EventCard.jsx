import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import BookingModal from "./BookingModal";

const EventCard = ({
  name,
  description,
  date,
  totalSeats,
  bookedSeats,
  location,
  id,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{name}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div>
            <p>Date</p>
            <p>{date}</p>
          </div>
          <div>
            <p>Total Seats</p>
            <p>{totalSeats}</p>
          </div>
          <div>
            <p>Booked Seats</p>
            <p>{bookedSeats}</p>
          </div>
          <p>{location}</p>
        </CardContent>
        <CardFooter>
          <Button onClick={() => setOpen(true)}>Book Seat</Button>
        </CardFooter>
      </Card>
      <BookingModal
        open={open}
        onClose={() => setOpen(false)}
        event={{ id, name }}
        onConfirm={(id) => {
          console.log("Booking confirmed for event:", id);
        }}
      />
    </>
  );
};

export default EventCard;
