import { Router } from "express";
import { loginController, signUpController } from "./auth.controller";
const router = Router();
router.post("/signup", signUpController);
router.post("/login", loginController);
export const authRoute = router;
//# sourceMappingURL=auth.routes.js.map