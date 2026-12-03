import type { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { throwError } from "../../utils/throwError";
import { eventService } from "./event.service";
import { eventInputValidator } from "./event.validator";

const getAllEvents = async (req: Request, res: Response) => {
	const parsed = eventInputValidator.queryValidator.safeParse(req.query.search);
	if (!parsed.success) {
		throwError(400, parsed.error?.issues[0]?.message ?? "Validation Error");
	}
	const result = await eventService.getAllEvents(parsed.data);
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "Events retrieved successfully",
		data: result,
	});
};

const getEventById = async (req: Request, res: Response) => {
	const parsed = eventInputValidator.paramValidator.safeParse(req.params.id);
	if (!parsed.success) {
		throwError(400, parsed.error?.issues[0]?.message ?? "Validation Error");
	}
	const result = await eventService.getEventById(parsed.data as number);
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "Event retrieved successfully",
		data: result,
	});
};

const createEvent = async (req: Request, res: Response) => {
	const parsed = eventInputValidator.createEventValidator.safeParse(req.body);
	if (!parsed.success) {
		throwError(400, parsed.error?.issues[0]?.message ?? "Validation Error");
	}
	const organizerId = Number(req.user?.id);
	const result = await eventService.createEvent(organizerId, parsed.data!);
	sendResponse(res, {
		statusCode: 201,
		success: true,
		message: "Event created successfully",
		data: result,
	});
};

const updateEvent = async (req: Request, res: Response) => {
	const idParsed = eventInputValidator.paramValidator.safeParse(req.params.id);
	if (!idParsed.success) {
		throwError(400, "Invalid event id");
	}
	const parsed = eventInputValidator.updateEventValidator.safeParse(req.body);
	if (!parsed.success) {
		throwError(400, parsed.error?.issues[0]?.message ?? "Validation Error");
	}
	if (!parsed.data) {
		throwError(400, "Validation Error");
	}
	const id = idParsed.data as number;
	const organizerId = Number(req.user?.id);
	const result = await eventService.updateEvent(id, organizerId, parsed.data!);
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "Event updated successfully",
		data: result,
	});
};

const deleteEvent = async (req: Request, res: Response) => {
	const idParsed = eventInputValidator.paramValidator.safeParse(req.params.id);
	if (!idParsed.success) {
		throwError(400, "Invalid event id");
	}
	const id = idParsed.data as number;
	const organizerId = Number(req.user?.id);
	await eventService.deleteEvent(id, organizerId);
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "Event deleted successfully",
		data: null,
	});
};

export const eventController = {
	getAllEvents,
	getEventById,
	createEvent,
	updateEvent,
	deleteEvent,
};
