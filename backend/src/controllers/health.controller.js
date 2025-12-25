import mongoose from "mongoose";
import { ApiResponse, asyncHandler } from "../utils/index.js";

export const healthCheck = asyncHandler(async (req, res) => {
    const dbState = mongoose.connection.readyState === 1 ? "up" : "down";

    return res.status(200).json(
        new ApiResponse(200, {
            server: "up",
            database: dbState
        }, "Health check passed")
    );
});