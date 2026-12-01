import type { NextFunction, Request, Response } from "express";

export const notFound = (req: Request, res: Response) => {
	res.status(404).json({
		success: false,
		message: `Route ${req.method} ${req.originalUrl} not found `,
	});
};

export const globalErrorHandler = (
	err: any,
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const status = err.status || 500;
	const message = err.message || "Internal server error";
	res.status(status).json({
		success: false,
		message,
		...(err.errors ? { errors: err.errors } : {}),
	});
};
