"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
const logger_1 = require("../utils/logger");
const LOCAL_FALLBACK_URI = 'mongodb://127.0.0.1:27017/stitchspec';
const connectDB = async () => {
    try {
        const conn = await mongoose_1.default.connect(env_1.config.mongoUri);
        logger_1.logger.info(`MongoDB Connected: ${conn.connection.host}`);
        return true;
    }
    catch (error) {
        logger_1.logger.error('Error connecting to MongoDB', error);
        // Atlas SRV records can fail on some networks (DNS queryTxt ESERVFAIL).
        // Fallback to local Mongo in development to keep the app usable.
        if (env_1.config.nodeEnv === 'development') {
            try {
                logger_1.logger.warn(`Retrying MongoDB connection with fallback URI: ${LOCAL_FALLBACK_URI}`);
                const fallbackConn = await mongoose_1.default.connect(LOCAL_FALLBACK_URI);
                logger_1.logger.info(`MongoDB Connected (fallback): ${fallbackConn.connection.host}`);
                return true;
            }
            catch (fallbackError) {
                logger_1.logger.error('Fallback MongoDB connection failed', fallbackError);
            }
        }
        logger_1.logger.warn('Starting in degraded mode without database connection');
        return false;
    }
};
exports.connectDB = connectDB;
