import * as z from "zod";

export const SignupValidator = z
	.object({
		name: z.string().min(1),
		email: z.email(),
		password: z.string().min(8),
		role: z.enum(["attendee", "organizer"]).default("attendee"),
	})
	.strict();

export const LoginValidator = z
	.object({
		email: z.email(),
		password: z.string(),
	})
	.strict();

export type ISignup = z.infer<typeof SignupValidator>;
export type ILogin = z.infer<typeof LoginValidator>;
