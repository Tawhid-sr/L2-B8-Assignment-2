import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/throwError";

export const notFound = (req: Request, res: Response) => {
	res.status(404).json({
		success: false,
		message: `Route ${req.method} ${req.originalUrl} not found`,
	});
};

export const globalErrorHandler = (
	err: any,
	_req: Request,
	res: Response,
	_next: NextFunction,
) => {
	let status = err instanceof AppError ? err.statusCode : 500;
	let message = err.message || "Internal server error";
	const errors = err.errors;

	if (err.code === "23505") {
		status = 409;
		message = "Email already registered";
	}

	res.status(status).json({
		success: false,
		message,
		stack: err.stack,
		...(errors ? { errors } : {}),
	});
};
