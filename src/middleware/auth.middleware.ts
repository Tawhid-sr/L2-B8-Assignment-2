import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { JwtPayload } from "jsonwebtoken";
import { verifyToken } from "../utils/jwt";
import { throwError } from "../utils/throwError";

const verifyJwtToken: RequestHandler = async (
req: Request,
_res: Response,
next: NextFunction,
) => {
	const authHeader = req.headers.authorization as string;
	if (!authHeader) {
		throwError(401, "Access Denied! Token not found!");
	}

	const token = authHeader.startsWith("Bearer ")
		? authHeader.slice(7)
		: authHeader;

	try {
		const decoded = verifyToken(token) as JwtPayload;
		req.user = decoded;
		next();
	} catch {
		throwError(401, "Invalid or expired token.");
	}
};

const authorizedRoles = (...roles: ("attendee" | "organizer")[]) => {
	return (req: Request, _res: Response, next: NextFunction) => {
		if (!req.user) throwError(401, "Unauthorized");
		if (!roles.includes(req.user!.role)) {
			throwError(403, "Forbidden: You don't have access!");
		}
		next();
	};
};

export const authMiddleware = { verifyJwtToken, authorizedRoles };
