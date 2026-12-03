import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { bookingController } from "./booking.controller";

const router = Router();

router.post("/book", bookingController.bookEvent);
router.get("/my-bookings", bookingController.getUserBookings);
router.patch("/cancel/:id", bookingController.cancelBooking);

export const bookingRouter = router;