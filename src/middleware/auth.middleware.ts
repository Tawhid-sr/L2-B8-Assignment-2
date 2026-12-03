import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { JwtPayload } from "jsonwebtoken";
import { verifyToken } from "../utils/jwt";
import { throwError } from "../utils/throwError";

const verifyJwtToken: RequestHandler = async (
	req: Request,
	_res: Response,
	next: NextFunction,
) => {
	const authHeader = req.headers.authorization;
	if (!authHeader) {
		return throwError(401, "Access Denied! Token not found!");
	}

	const token = authHeader.startsWith("Bearer ")
		? authHeader.slice(7)
		: authHeader;

	try {
		const decoded = verifyToken(token);
		req.user = decoded as JwtPayload;
		next();
	} catch {
		throwError(401, "Invalid or expired token.");
	}
};

const authorizedRoles = (...roles: ("attendee" | "organizer")[]) => {
	return (req: Request, _res: Response, next: NextFunction) => {
		if (!req.user) return throwError(401, "Unauthorized");
		if (!roles.includes(req.user.role)) {
			return throwError(403, "Forbidden: You don't have access!");
		}
		next();
	};
};

export const authMiddleware = { verifyJwtToken, authorizedRoles };
