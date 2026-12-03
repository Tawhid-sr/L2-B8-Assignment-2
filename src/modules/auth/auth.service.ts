import { pool } from "../../db";
import { signToken } from "../../utils/jwt";
import { compareHashed, hashedPassword } from "../../utils/passwordHelper";
import { throwError } from "../../utils/throwError";
import type { ILogin, ISignup } from "./auth.validator";

export const signupService = async (payload: ISignup) => {
	const { name, email, password, role } = payload;
	const hashed = await hashedPassword(password);
	const result = await pool.query(
		`INSERT INTO users (name , email , password , role )
    VALUES ($1 , $2 , $3 , $4) RETURNING id , name , email , role , created_at , updated_at`,
		[name, email, hashed, role],
	);
	return result.rows[0];
};

export const loginService = async (payload: ILogin) => {
	const { email, password } = payload;

	const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
		email,
	]);

	const user: { id: string } & ISignup = result.rows[0];
	if (!user) throwError(401, "Invalid Email or Password");

	const isPasswordValid = await compareHashed(password, user.password);
	if (!isPasswordValid) throwError(401, "Invalid Email or Password");

	const token = signToken({ id: user.id, role: user.role });

	return {
		token,
		user: {
			id: user.id,
			name: user.name,
			email: user.email,
			role: user.role,
		},
	};
};
