import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";

const router = Router();

router.get("/", eventController.getAllEvents);
router.get("/:id", eventController.getEventById);
router.post("/", eventController.createEvent);
router.patch("/:id", eventController.updateEvent);
router.delete("/:id", eventController.deleteEvent);

export const eventRouter = router;
