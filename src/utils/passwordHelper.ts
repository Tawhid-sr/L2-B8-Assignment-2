import bcrypt from "bcryptjs";

export const hashedPassword = (password: string): Promise<string> =>
	bcrypt.hash(password, 10);

export const compareHashed = (
	plainPassword: string,
	hashedPassword: string,
): Promise<boolean> => bcrypt.compare(plainPassword, hashedPassword);
