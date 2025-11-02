import eventModel from "./models/eventModel.js";

export const seedEvents = async () => {
  try {
    const count = await eventModel.countDocuments();
    if (count > 0) {
      console.log("Event data already exists, skipping seeding...");
      return;
    }

    const dummyEvents = [
      {
        name: "Tech Innovators Conference 2025",
        date: new Date("2025-12-15"),
        totalSeats: 200,
        bookedSeats: 40,
        location: "Bangalore, India",
        description: "A gathering of tech innovators and startup founders.",
      },
      {
        name: "Music Fest 2025",
        date: new Date("2025-11-20"),
        totalSeats: 500,
        bookedSeats: 120,
        location: "Pune, India",
        description: "An open-air concert featuring popular Indian artists.",
      },
      {
        name: "Startup Pitch Night",
        date: new Date("2025-12-05"),
        totalSeats: 150,
        bookedSeats: 60,
        location: "Mumbai, India",
        description: "Event for startups to pitch ideas to investors.",
      },
    ];

    await eventModel.insertMany(dummyEvents);
    console.log("Seed data inserted successfully!");
  } catch (error) {
    console.error("Error seeding data:", error);
  }
};
