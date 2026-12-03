import app from "./app";
import { config } from "./configs";
import { initDB } from "./db";
async function startServer() {
    try {
        await initDB();
        app.listen(config.PORT, () => {
            console.log("server is running");
        });
    }
    catch (error) {
        console.error("Failed to start server", error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=server.js.map