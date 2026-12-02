import type { Response } from "express";

export interface Tresponse<T> {
	statusCode: number;
	success: boolean;
	message: string;
	data?: T;
	errors?: { field: string; message: string }[];
}

export const sendResponse = <T>(res: Response, data: Tresponse<T>) => {
	res.status(data.statusCode).json({
		success: data.success,
		message: data.message,
		data: data.data ?? null,
		...(data.errors ? { errors: data.errors } : {}),
	});
};
