import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { bookingController } from "./booking.controller";
const router = Router();
router.post("/", authMiddleware.verifyJwtToken, authMiddleware.authorizedRoles("attendee", "organizer"), bookingController.bookEvent);
router.get("/", authMiddleware.verifyJwtToken, bookingController.getUserBookings);
router.patch("/:id/cancel", authMiddleware.verifyJwtToken, bookingController.cancelBooking);
export const bookingRouter = router;
//# sourceMappingURL=booking.routes.js.map