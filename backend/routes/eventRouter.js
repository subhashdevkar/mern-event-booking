import express from "express";
import { validateParams } from "../middlewares/validation.js";
import { getAllEvents, getEventById } from "../controllers/eventController.js";

const eventRouter = express.Router();

eventRouter.get("/", getAllEvents);
eventRouter.get("/:id", validateParams(["id"]), getEventById);

export default eventRouter;
