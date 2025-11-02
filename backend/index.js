import express from "express";
import "dotenv/config";
import connectDb from "./config/mongoose.js";
import userRouter from "./routes/userRouter.js";
import cors from "cors";
import http from "http";
import eventRouter from "./routes/eventRouter.js";
import bookingRouter from "./routes/bookingRouter.js";
import { setupSocket } from "./socket/connection.js";
import { seedEvents } from "./seed.js";
const app = express();
const server = http.createServer(app);

setupSocket(server);

const PORT = process.env.PORT || 4000;
app.use(express.json());
app.use(cors());

connectDb()
  .then(() => {
    seedEvents();
  })
  .catch((er) => {
    console.log("Mongodb not connected", er);
  });

app.use("/auth", userRouter);
app.use("/event", eventRouter);
app.use("/booking", bookingRouter);
app.use("/", (req, res) => {
  res.send("api is working");
});

server.listen(PORT, () =>
  console.log(`Server is started on http://localhost:${PORT}`)
);
