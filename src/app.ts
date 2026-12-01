import express, {
	type Application,
	type Request,
	type Response,
} from "express";
import { globalErrorHandler, notFound } from "./middleware/error.middleware";
import { sendResponse } from "./utils/sendResponse";

const app: Application = express();
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
	res.send({
		message: "Hello from server",
	});
});

app.get("/test-error", (req: Request, res: Response) => {
	sendResponse(res, {
		statusCode: 400,
		success: false,
		message: "something broke",
		errors: "some thing broke",
	});
});

app.use(notFound);
app.use(globalErrorHandler);

export default app;
