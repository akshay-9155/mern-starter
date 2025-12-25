import { Router } from "express";
import {
    register,
    login,
    refreshToken,
    logout
} from "../controllers/auth.controller.js";
import {
    registerValidator,
    loginValidator
} from "../validators/index.js";
import { validate } from "../middlewares/index.js";
import { authLimiter } from "../shared/index.js";

const router = Router();

router.post("/register", authLimiter, registerValidator, validate, register);
router.post("/login", authLimiter, loginValidator, validate, login);
router.post("/refresh", authLimiter, refreshToken);
router.post("/logout", authLimiter, logout);

export default router;