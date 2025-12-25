import {ApiError} from "../utils/index.js";

const errorHandler = (err, req, res, next) => {
    let error = err;

    // 🟢 Mongoose Validation Error
    if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map(e => e.message);
        const uniqueMessage = [...new Set(messages)][0];

        error = new ApiError(400, uniqueMessage || "Validation Error");
    }

    // 🟢 Invalid Mongo ObjectId
    if (error.name === "CastError") {
        error = new ApiError(400, "Invalid resource ID");
    }

    // 🟢 Duplicate key error
    if (error.code === 11000) {
        const field = Object.keys(error.keyValue)[0];
        error = new ApiError(409, `${field} already exists`);
    }

    // 🟠 JWT Errors
    if (error.name === "JsonWebTokenError") {
        error = new ApiError(401, "Invalid token");
    }

    if (error.name === "TokenExpiredError") {
        error = new ApiError(401, "Token expired");
    }

    // 🔴 Unknown errors
    if (!(error instanceof ApiError)) {
        error = new ApiError(
            error.statusCode || 500,
            error.message || "Internal Server Error"
        );
    }

    // 🔴 LOG ERROR (centralized)
    logger.error(
        {
            err: error,
            path: req.originalUrl,
            method: req.method
        },
        error.message
    );

    const response = {
        success: false,
        message: error.message,
        errors: error.errors || []
    };

    // Only show stack in development
    if (process.env.NODE_ENV !== "production") {
        response.stack = error.stack;
    }

    return res.status(error.statusCode).json(response);
};

export default errorHandler;