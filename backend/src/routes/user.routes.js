import { Router } from "express";
import { allowRoles, protect, validate } from "../middlewares/index.js";
import {
    paginationValidator,
    updateUserValidator
} from "../validators/index.js";
import { ROLES } from "../shared/index.js";
import {
    getMyProfile,
    getAllUsers,
    updateUserById,
    deleteUserById
} from "../controllers/user.controller.js";

const router = Router();

// Logged-in user
router.get("/me", protect, getMyProfile);

router.get(
    "/",
    protect,
    allowRoles(ROLES.ADMIN),
    paginationValidator,
    validate,
    getAllUsers
);

router.patch(
    "/:id",
    protect,
    allowRoles(ROLES.ADMIN),
    updateUserValidator,
    validate,
    updateUserById
);

router.delete(
    "/:id",
    protect,
    allowRoles(ROLES.ADMIN),
    deleteUserById
);

export default router;
