import bcrypt from "bcryptjs";
export const hashedPassword = (password) => bcrypt.hash(password, 10);
export const compareHashed = (plainPassword, hashedPassword) => bcrypt.compare(plainPassword, hashedPassword);
//# sourceMappingURL=passwordHelper.js.map