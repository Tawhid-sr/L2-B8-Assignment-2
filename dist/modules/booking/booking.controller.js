import { sendResponse } from "../../utils/sendResponse";
import { throwError } from "../../utils/throwError";
import { bookingService } from "./booking.service";
import { bookingInputValidator } from "./booking.validator";
const bookEvent = async (req, res) => {
    const parsed = bookingInputValidator.bookEventValidator.safeParse(req.body);
    if (!parsed.success) {
        throwError(400, parsed.error?.issues[0]?.message ?? "Validation Error");
    }
    const userId = Number(req.user?.id);
    const result = await bookingService.bookEvent(userId, parsed.data);
    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Tickets booked successfully",
        data: result,
    });
};
const getUserBookings = async (req, res) => {
    const userId = Number(req.user?.id);
    const result = await bookingService.getUserBookings(userId);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Bookings retrieved successfully",
        data: result,
    });
};
const cancelBooking = async (req, res) => {
    const parsed = bookingInputValidator.paramValidator.safeParse(req.params.id);
    if (!parsed.success) {
        throwError(400, "Invalid booking id");
    }
    const userId = Number(req.user?.id);
    const result = await bookingService.cancelBooking(parsed.data, userId);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Booking cancelled successfully",
        data: result,
    });
};
export const bookingController = {
    bookEvent,
    getUserBookings,
    cancelBooking,
};
//# sourceMappingURL=booking.controller.js.map