import express from "express";
import routes from "./routes/index.js";
import { errorHandler, requestLogger } from "./middlewares/index.js";
import { apiLimiter } from "./shared/index.js";

const app = express();

// Core middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🟢 Request logger
app.use(requestLogger);

// Base API route
app.use(apiLimiter);
app.use("/api/v1", routes);

// Error middleware (always last)
app.use(errorHandler);

export default app;