import EventCard from "@/components/EventCard";
import { getAllEvents } from "@/services/eventApi";
import React, { useEffect, useState } from "react";

const Home = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const getEvents = async () => {
      const response = await getAllEvents();
      setEvents(response.data);
    };
    getEvents();
  }, []);
  return (
    <div>
      <div>
        {events.length &&
          events.map((item) => (
            <EventCard
              key={item._id}
              name={item.name}
              description={item.description}
              date={item.date}
              totalSeats={item.totalSeats}
              bookedSeats={item.bookedSeats}
              location={item.location}
              id={item._id}
            />
          ))}
      </div>
    </div>
  );
};

export default Home;
