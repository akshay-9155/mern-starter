import { query, body, param } from "express-validator";

export const paginationValidator = [
    query("page").optional().isInt({ min: 1 }).toInt(),
    query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
    query("sort").optional().isString(),
    query("order").optional().isIn(["asc", "desc"])
];

export const updateUserValidator = [
    param("id").isMongoId().withMessage("Invalid user id"),

    body("name")
        .optional()
        .trim()
        .isLength({ min: 2 })
        .withMessage("Name must be at least 2 characters"),

    body("role")
        .optional()
        .isIn(["USER", "ADMIN"])
        .withMessage("Invalid role")
];