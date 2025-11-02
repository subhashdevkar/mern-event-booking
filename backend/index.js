import express from "express";
import "dotenv/config";
import connectDb from "./config/mongoose.js";
import userRouter from "./routes/userRouter.js";
import cors from "cors";
import eventRouter from "./routes/eventRouter.js";
import bookingRouter from "./routes/bookingRouter.js";
const app = express();
const PORT = process.env.PORT || 4000;
app.use(express.json());
app.use(cors());
connectDb();

app.use("/auth", userRouter);
app.use("/event", eventRouter);
app.use("/booking", bookingRouter);
app.use("/", (req, res) => {
  res.send("api is working");
});

app.listen(PORT, () =>
  console.log(`Server is started on http://localhost:${PORT}`)
);
