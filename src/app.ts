import express, {
	type Application,
	type Request,
	type Response,
} from "express";
import { globalErrorHandler, notFound } from "./middleware/error.middleware";
import { authRoute } from "./modules/auth/auth.routes";

const app: Application = express();
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: Request, res: Response) => {
	res.send({
		message: "Hello from server",
	});
});

app.use("/api/auth", authRoute);
app.use("/api/events", eventRouter);

app.use(notFound);
app.use(globalErrorHandler);
export default app;
