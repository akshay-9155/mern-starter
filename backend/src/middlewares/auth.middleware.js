import jwt from "jsonwebtoken";
import {ApiError} from "../utils/index.js";

export const protect = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        throw new ApiError(401, "Authentication required");
    }
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        );

        req.user = decoded;
        next();
    } catch {
        throw new ApiError(401, "Invalid or expired token");
    }
};