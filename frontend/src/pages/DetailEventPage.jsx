import { getUserBookings } from "@/services/bookingApi";
import React, { useEffect, useState } from "react";
import { CalendarDays, MapPin, Users } from "lucide-react";

const DetailEventPage = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const getUserBooking = async () => {
      const response = await getUserBookings();
      if (response.success) {
        setBookings(response.bookings);
      }
    };
    getUserBooking();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        My Booked Events
      </h1>

      {bookings.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((item) => (
            <div
              key={item._id}
              className="p-5 rounded-2xl shadow-md border border-gray-100 bg-white hover:shadow-lg transition-all"
            >
              <h2 className="text-lg font-bold text-blue-600 mb-2">
                {item?.eventId?.name}
              </h2>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {item?.eventId?.description}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-700 mb-1">
                <CalendarDays className="w-4 h-4 text-blue-500" />
                <span>
                  {new Date(item?.eventId?.date).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-700 mb-1">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>{item?.eventId?.location}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-700 mt-2">
                <Users className="w-4 h-4 text-green-600" />
                <span>Seats Booked: {item.seatsBooked}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-lg mt-10">
          No events booked yet.
        </p>
      )}
    </div>
  );
};

export default DetailEventPage;
