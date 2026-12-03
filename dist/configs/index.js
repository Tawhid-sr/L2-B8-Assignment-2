import path from "node:path";
import dotenv from "dotenv";
dotenv.config({
    path: path.join(process.cwd(), ".env"),
});
export const config = {
    PORT: process.env.PORT,
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
    DATABASE_URL: process.env.DATABASE_URL,
};
//# sourceMappingURL=index.js.map