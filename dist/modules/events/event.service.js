import { pool } from "../../db";
import { throwError } from "../../utils/throwError";
const getAllEvents = async (search) => {
    if (search && search.trim() !== "") {
        const r = await pool.query(`SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1 ORDER BY created_at DESC`, [`%${search.trim()}%`]);
        return r.rows;
    }
    const r = await pool.query(`SELECT * FROM events ORDER BY created_at DESC`);
    return r.rows;
};
const getEventById = async (id) => {
    const r = await pool.query(`SELECT * FROM events WHERE id = $1`, [id]);
    const event = r.rows[0];
    if (!event) {
        throwError(404, "Event not found");
    }
    const o = await pool.query(`SELECT id , name , email FROM users WHERE id = $1`, [event.organizer_id]);
    return { ...event, organizer: o.rows[0] ?? null };
};
const createEvent = async (organizerId, payload) => {
    const { title, description, category, date, location, total_seats, price } = payload;
    const r = await pool.query(`INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
		 VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8) RETURNING *`, [title, description, category, date, location, total_seats, price, organizerId]);
    return r.rows[0];
};
const updateEvent = async (id, organizerId, payload) => {
    const existing = await pool.query(`SELECT * FROM events WHERE id = $1`, [id]);
    if (!existing.rows[0]) {
        throwError(404, "Event not found");
    }
    if (existing.rows[0].organizer_id !== organizerId) {
        throwError(403, "You are not the owner of this event");
    }
    const entries = Object.entries(payload).filter(([, v]) => v !== undefined);
    if (entries.length === 0) {
        throwError(400, "At least one field is required to update");
    }
    const setParts = [];
    const values = [];
    let paramIndex = 1;
    for (const [field, value] of entries) {
        setParts.push(`${field} = $${paramIndex}`);
        values.push(value);
        paramIndex++;
    }
    const totalSeatsEntry = entries.find(([f]) => f === "total_seats");
    if (totalSeatsEntry) {
        const soldResult = await pool.query(`SELECT COALESCE(SUM(tickets_booked), 0)::int as sold FROM bookings WHERE event_id = $1 AND status = 'confirmed'`, [id]);
        const sold = soldResult.rows[0].sold;
        const newTotal = Number(totalSeatsEntry[1]);
        const availableSeats = newTotal - sold;
        if (availableSeats < 0) {
            throwError(400, "total_seats cannot be lower than tickets already sold");
        }
        setParts.push(`available_seats = $${paramIndex}`);
        values.push(availableSeats);
        paramIndex++;
    }
    setParts.push(`updated_at = NOW()`);
    const r = await pool.query(`UPDATE events SET ${setParts.join(", ")} WHERE id = $${paramIndex} RETURNING *`, [...values, id]);
    return r.rows[0];
};
const deleteEvent = async (id, organizerId) => {
    const existing = await pool.query(`SELECT * FROM events WHERE id = $1`, [id]);
    if (!existing.rows[0]) {
        throwError(404, "Event not found");
    }
    if (existing.rows[0].organizer_id !== organizerId) {
        throwError(403, "You are not the owner of this event");
    }
    const confirmed = await pool.query(`SELECT id FROM bookings WHERE event_id = $1 AND status = 'confirmed' LIMIT 1`, [id]);
    if (confirmed.rows.length > 0) {
        throwError(400, "Cannot delete event with confirmed bookings");
    }
    await pool.query(`DELETE FROM events WHERE id = $1`, [id]);
    return null;
};
export const eventService = {
    getAllEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent,
};
//# sourceMappingURL=event.service.js.map