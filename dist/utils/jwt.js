import jwt from "jsonwebtoken";
import { config } from "../configs";
export const signToken = (payload) => {
    return jwt.sign(payload, config.JWT_SECRET, {
        expiresIn: config.JWT_EXPIRES_IN,
    });
};
export const verifyToken = (token) => {
    return jwt.verify(token, config.JWT_SECRET);
};
//# sourceMappingURL=jwt.js.map