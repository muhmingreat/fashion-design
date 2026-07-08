"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.config = {
    port: process.env.PORT || 5000,
    nodeEnv: process.env.NODE_ENV || 'development',
    maxUploadSize: 10 * 1024 * 1024, // 10MB
    uploadDir: process.env.UPLOAD_DIR || 'uploads/',
    corsOrigin: process.env.CORS_ORIGIN || '*',
    mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/stitchspec',
    pythonAiUrl: process.env.PYTHON_AI_URL || 'http://127.0.0.1:8001',
};
