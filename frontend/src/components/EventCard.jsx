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
import { CalendarDays, MapPin, Users } from "lucide-react";
import BookingModal from "./BookingModal";

const EventCard = ({ name, description, date, totalSeats, location, id }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card className="w-full max-w-sm mx-auto shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl border border-gray-100 bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-xl font-semibold text-gray-800">
            {name}
          </CardTitle>
          <CardDescription className="text-sm text-gray-500 line-clamp-2">
            {description || "No description available."}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3 text-gray-700">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-blue-500" />
            <p className="text-sm">
              <span className="font-semibold">Date:</span>{" "}
              {new Date(date).toLocaleDateString()}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-green-600" />
            <p className="text-sm">
              <span className="font-semibold">Seats:</span>
              {totalSeats}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-500" />
            <p className="text-sm font-medium">{location}</p>
          </div>
        </CardContent>

        <CardFooter className="pt-3 flex justify-end">
          <Button
            onClick={() => setOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6"
          >
            Book Seat
          </Button>
        </CardFooter>
      </Card>

      {open && (
        <BookingModal
          open
          onClose={() => setOpen(false)}
          event={{ id, name }}
          onConfirm={(id) => {
            console.log("Booking confirmed for event:", id);
          }}
        />
      )}
    </>
  );
};

export default EventCard;
