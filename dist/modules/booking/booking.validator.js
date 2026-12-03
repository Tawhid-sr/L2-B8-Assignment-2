import * as z from "zod";
const bookEventValidator = z.object({
    event_id: z.coerce.number().int().positive(),
    tickets_booked: z.coerce.number().int().min(1, "Must be at least 1"),
});
const paramValidator = z.coerce.number().int().positive();
export const bookingInputValidator = {
    bookEventValidator,
    paramValidator,
};
//# sourceMappingURL=booking.validator.js.map