import { verifyToken } from "../utils/jwt";
import { throwError } from "../utils/throwError";
const verifyJwtToken = async (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        throwError(401, "Access Denied! Token not found!");
    }
    const token = authHeader.startsWith("Bearer ")
        ? authHeader.slice(7)
        : authHeader;
    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    }
    catch {
        throwError(401, "Invalid or expired token.");
    }
};
const authorizedRoles = (...roles) => {
    return (req, _res, next) => {
        if (!req.user)
            throwError(401, "Unauthorized");
        if (!roles.includes(req.user.role)) {
            throwError(403, "Forbidden: You don't have access!");
        }
        next();
    };
};
export const authMiddleware = { verifyJwtToken, authorizedRoles };
//# sourceMappingURL=auth.middleware.js.map