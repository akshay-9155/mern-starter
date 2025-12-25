import dotenv from "dotenv";
import mongoose from "mongoose";
import app from "./app.js";
import connectDB from "./config/db.js";
import logger from "./config/logger.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        logger.info(`Server running on http://localhost:${PORT}`);
        logger.info(`Check health on http://localhost:${PORT}/api/v1/health`);
    });
});

const shutdown = async (signal) => {
    logger.warn(`Received ${signal}. Shutting down gracefully...`);
    await mongoose.connection.close();
    process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);