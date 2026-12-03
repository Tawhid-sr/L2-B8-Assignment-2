import express, {
	type Application,
	type Request,
	type Response,
} from "express";
import { globalErrorHandler, notFound } from "./middleware/error.middleware";
import { authRoute } from "./modules/auth/auth.routes";
import { eventRouter } from "./modules/events/event.routes";
import { bookingRouter } from "./modules/booking/booking.routes";

const app: Application = express();
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: Request, res: Response) => {
	res.send({
		message: "Hello from server",
	});
});

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/bookings", bookingRouter);

app.use(notFound);
app.use(globalErrorHandler);
export default app;
