import * as z from "zod";

const queryValidator = z.string().optional();

const paramValidator = z.coerce.number().int().positive();

const createEventValidator = z.object({
	title: z.string().min(1, "Title is required"),
	description: z.string().min(1, "Description is required"),
	category: z.string().min(1, "Category is required"),
	date: z.iso.datetime({ message: "Invalid date format" }),
	location: z.string().min(1, "Location is required"),
	total_seats: z.coerce.number().int().min(1, "Must be at least 1"),
	price: z.coerce.number().min(0, "Price must be 0 or greater"),
});

const updateEventValidator = z.object({
	title: z.string().min(1).optional(),
	description: z.string().min(1).optional(),
	category: z.string().min(1).optional(),
	date: z.iso.datetime({ message: "Invalid date format" }).optional(),
	location: z.string().min(1).optional(),
	total_seats: z.coerce.number().int().min(1).optional(),
	price: z.coerce.number().min(0).optional(),
});

export type CreateEventInput = z.infer<typeof createEventValidator>;
export type UpdateEventInput = z.infer<typeof updateEventValidator>;

export const eventInputValidator = {
	queryValidator,
	paramValidator,
	createEventValidator,
	updateEventValidator,
};
