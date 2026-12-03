import { pool } from "../../db";
import { throwError } from "../../utils/throwError";
const bookEvent = async (userId, payload) => {
    const { event_id, tickets_booked } = payload;
    const eventResult = await pool.query(`SELECT * FROM events WHERE id = $1`, [event_id]);
    if (!eventResult.rows[0]) {
        throwError(404, "Event not found");
    }
    const event = eventResult.rows[0];
    if (event.organizer_id === userId) {
        throwError(403, "Organizer cannot book their own event");
    }
    if (new Date(event.date) <= new Date()) {
        throwError(400, "Event date has already passed");
    }
    if (event.available_seats < tickets_booked) {
        throwError(400, "Insufficient available seats for this event");
    }
    const client = await pool.connect();
    try {
        await client.query(`BEGIN`);
        const total_price = Number(event.price) * tickets_booked;
        await client.query(`UPDATE events SET available_seats = available_seats - $1 WHERE id = $2`, [tickets_booked, event_id]);
        const bookingResult = await client.query(`INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price) VALUES ($1, $2, $3, $4) RETURNING *`, [event_id, userId, tickets_booked, total_price]);
        await client.query(`COMMIT`);
        return bookingResult.rows[0];
    }
    catch (error) {
        await client.query(`ROLLBACK`);
        throw error;
    }
    finally {
        client.release();
    }
};
const getUserBookings = async (userId) => {
    const r = await pool.query(`SELECT b.id, b.event_id, b.tickets_booked, b.total_price, b.status, b.created_at,
				e.title, e.date, e.location
		 FROM bookings b
		 JOIN events e ON b.event_id = e.id
		 WHERE b.attendee_id = $1
		 ORDER BY b.created_at DESC`, [userId]);
    return r.rows.map((row) => ({
        id: row.id,
        event: {
            id: row.event_id,
            title: row.title,
            date: row.date,
            location: row.location,
        },
        tickets_booked: row.tickets_booked,
        total_price: row.total_price,
        status: row.status,
        created_at: row.created_at,
    }));
};
const cancelBooking = async (bookingId, userId) => {
    const bookingResult = await pool.query(`SELECT * FROM bookings WHERE id = $1`, [bookingId]);
    if (!bookingResult.rows[0]) {
        throwError(404, "Booking not found");
    }
    const booking = bookingResult.rows[0];
    if (booking.attendee_id !== userId) {
        throwError(403, "Booking belongs to another user");
    }
    if (booking.status === "cancelled") {
        throwError(409, "Booking already cancelled");
    }
    const eventResult = await pool.query(`SELECT date FROM events WHERE id = $1`, [booking.event_id]);
    if (!eventResult.rows[0]) {
        throwError(404, "Event not found");
    }
    if (new Date(eventResult.rows[0].date) <= new Date()) {
        throwError(400, "Event date has already passed");
    }
    const r = await pool.query(`UPDATE bookings SET status = 'cancelled', updated_at = NOW() WHERE id = $1 RETURNING *`, [bookingId]);
    await pool.query(`UPDATE events SET available_seats = available_seats + $1, updated_at = NOW() WHERE id = $2`, [booking.tickets_booked, booking.event_id]);
    return r.rows[0];
};
export const bookingService = {
    bookEvent,
    getUserBookings,
    cancelBooking,
};
//# sourceMappingURL=booking.service.js.map