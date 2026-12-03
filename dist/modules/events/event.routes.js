import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";
const router = Router();
router.get("/", eventController.getAllEvents);
router.get("/:id", eventController.getEventById);
router.post("/", authMiddleware.verifyJwtToken, authMiddleware.authorizedRoles("organizer"), eventController.createEvent);
router.patch("/:id", authMiddleware.verifyJwtToken, authMiddleware.authorizedRoles("organizer"), eventController.updateEvent);
router.delete("/:id", authMiddleware.verifyJwtToken, authMiddleware.authorizedRoles("organizer"), eventController.deleteEvent);
export const eventRouter = router;
//# sourceMappingURL=event.routes.js.map