import { sendResponse } from "../../utils/sendResponse";
import { throwError } from "../../utils/throwError";
import { loginService, signupService } from "./auth.service";
import { LoginValidator, SignupValidator } from "./auth.validator";
export const signUpController = async (req, res) => {
    const parsed = SignupValidator.safeParse(req.body);
    if (!parsed.success)
        return throwError(400, parsed.error?.issues[0]?.message);
    const result = await signupService(parsed.data);
    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "User registered successfully",
        data: result,
    });
};
export const loginController = async (req, res) => {
    const parsed = LoginValidator.safeParse(req.body);
    if (!parsed.success)
        return throwError(400, parsed.error?.issues[0]?.message);
    const result = await loginService(parsed.data);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Login successful",
        data: result,
    });
};
//# sourceMappingURL=auth.controller.js.map