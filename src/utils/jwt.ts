import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import { config } from "../configs";

export interface jwtPayload {
	id: string;
	role: "attendee" | "organizer";
}

export const signToken = (payload: jwtPayload): string => {
	return jwt.sign(payload, config.JWT_SECRET, {
		expiresIn: config.JWT_EXPIRES_IN as SignOptions["expiresIn"],
	});
};

export const verifyToken = (token: string): JwtPayload => {
	return jwt.verify(token, config.JWT_SECRET) as JwtPayload;
};
