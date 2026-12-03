import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";
import { config } from "../configs";
export const pool = new Pool({
    connectionString: config.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false,
    },
});
export const initDB = async () => {
    const schemaPath = path.resolve(process.cwd(), "schema.sql");
    const sql = fs.readFileSync(schemaPath, "utf-8");
    await pool.query(sql);
    console.log("Database table initialized");
};
//# sourceMappingURL=index.js.map