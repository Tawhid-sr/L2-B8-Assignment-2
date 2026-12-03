export const sendResponse = (res, data) => {
    res.status(data.statusCode).json({
        success: data.success,
        message: data.message,
        data: data.data ?? null,
        ...(data.errors ? { errors: data.errors } : {}),
    });
};
//# sourceMappingURL=sendResponse.js.map