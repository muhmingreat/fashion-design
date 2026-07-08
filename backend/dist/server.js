"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const env_1 = require("./config/env");
const logger_1 = require("./utils/logger");
const error_1 = require("./middleware/error");
const api_routes_1 = __importDefault(require("./routes/api.routes"));
const db_1 = require("./config/db");
const mongoose_1 = __importDefault(require("mongoose"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
// Connect to MongoDB
(0, db_1.connectDB)();
// Middleware
app.use((0, helmet_1.default)({ crossOriginResourcePolicy: false })); // Security headers (modified to allow cross-origin images)
app.use((0, cors_1.default)({ origin: env_1.config.corsOrigin }));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, morgan_1.default)('combined', { stream: { write: (message) => logger_1.logger.info(message.trim()) } }));
// Serve Static Uploads
app.use('/uploads', express_1.default.static(path_1.default.join(__dirname, '../uploads')));
// Routes
app.use('/api', (req, res, next) => {
    const isDbConnected = mongoose_1.default.connection.readyState === 1;
    if (!isDbConnected) {
        return res.status(503).json({
            success: false,
            error: 'Database unavailable. Check MongoDB/Atlas connection and retry.',
        });
    }
    next();
});
app.use('/api', api_routes_1.default);
// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'StitchSpec API is running' });
});
// Error Handling
app.use(error_1.errorHandler);
app.listen(env_1.config.port, () => {
    logger_1.logger.info(`Server is running on port ${env_1.config.port} in ${env_1.config.nodeEnv} mode`);
});
