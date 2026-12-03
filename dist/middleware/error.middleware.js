import { AppError } from "../utils/throwError";
export const notFound = (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found`,
    });
};
export const globalErrorHandler = (err, _req, res, _next) => {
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
        ...(errors ? { errors } : {}),
    });
};
//# sourceMappingURL=error.middleware.js.map