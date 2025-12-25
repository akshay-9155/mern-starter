import rateLimit from "express-rate-limit";

const defaultHandler = (req, res) => {
    res.status(429).json({
        success: false,
        message: "Too many requests, please try again later",
        errors: []
    });
};

export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10,                 // 10 attempts per window
    standardHeaders: true,
    legacyHeaders: false,
    handler: defaultHandler
});

export const apiLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,  // 1 minute
    max: 100,                // 100 requests per minute
    standardHeaders: true,
    legacyHeaders: false,
    handler: defaultHandler
});