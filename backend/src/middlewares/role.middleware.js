import {ApiError} from "../utils/index.js";

export const allowRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            throw new ApiError(403, "Access denied");
        }

        if (!allowedRoles.includes(req.user.role)) {
            throw new ApiError(403, "Insufficient permissions");
        }

        next();
    };
};