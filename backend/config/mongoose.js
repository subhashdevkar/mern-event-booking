import mongoose from "mongoose";

const connectDb = () => {
  mongoose.connection.on("connected", () => console.log("database connected"));
  return mongoose.connect(`${process.env.MONGODB_URL}/mern-event-booking`);
};
export default connectDb;
