export class AppError extends Error {
    statusCode;
    errors;
    constructor(statusCode, message, errors) {
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
        Object.setPrototypeOf(this, AppError.prototype);
    }
}
export const throwError = (statusCode, message, errors) => {
    throw new AppError(statusCode, message, errors);
};
//# sourceMappingURL=throwError.js.map