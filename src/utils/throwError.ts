export class AppError extends Error {
	statusCode: number;
	errors?: {
		field: string;
		message: string;
	}[];

	constructor(
		statusCode: number,
		message: string,
		errors?: { field: string; message: string }[],
	) {
		super(message);
		this.statusCode = statusCode;
		this.errors = errors;
		Object.setPrototypeOf(this, AppError.prototype);
	}
}

export const throwError = (
	statusCode: number,
	message: string,
	errors?: {
		field: string;
		message: string;
	}[],
): never => {
	throw new AppError(statusCode, message, errors);
};
