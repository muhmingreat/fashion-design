"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateHumanPreview = exports.getAnalysisData = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const crypto_1 = __importDefault(require("crypto"));
const logger_1 = require("../utils/logger");
const env_1 = require("../config/env");
const guessMimeType = (filePath) => {
    const extension = path_1.default.extname(filePath).toLowerCase();
    if (extension === '.png')
        return 'image/png';
    if (extension === '.webp')
        return 'image/webp';
    return 'image/jpeg';
};
const resolveImagePath = (imagePath) => {
    const sanitizedImagePath = imagePath.replace(/^[/\\]+/, '');
    const normalizedUploadDir = env_1.config.uploadDir.replace(/[/\\]+$/, '');
    const fileName = path_1.default.basename(sanitizedImagePath);
    const candidates = [
        path_1.default.resolve(process.cwd(), sanitizedImagePath),
        path_1.default.resolve(process.cwd(), normalizedUploadDir, fileName),
    ];
    for (const candidate of candidates) {
        if (fs_1.default.existsSync(candidate)) {
            return candidate;
        }
    }
    throw new Error(`Image not found. Tried: ${candidates.join(', ')}`);
};
const getPythonAiBaseUrls = () => {
    const urls = new Set();
    urls.add(env_1.config.pythonAiUrl.replace(/\/+$/, ''));
    urls.add('http://127.0.0.1:8001');
    urls.add('http://localhost:8001');
    urls.add('http://127.0.0.1:8000');
    urls.add('http://localhost:8000');
    return Array.from(urls);
};
const getAnalysisData = async (imagePath) => {
    logger_1.logger.info(`[AI Service] Sending garment to Python AI: ${imagePath}`);
    try {
        const fullPath = resolveImagePath(imagePath);
        const fileBuffer = fs_1.default.readFileSync(fullPath);
        const baseUrls = getPythonAiBaseUrls();
        let lastError = null;
        for (const baseUrl of baseUrls) {
            try {
                const blob = new Blob([fileBuffer], { type: guessMimeType(fullPath) });
                const formData = new FormData();
                formData.append('file', blob, path_1.default.basename(fullPath));
                const response = await fetch(`${baseUrl}/analyze-garment`, {
                    method: 'POST',
                    body: formData,
                });
                if (!response.ok) {
                    const errorBody = await response.text();
                    throw new Error(`Python AI service failed (${response.status}) at ${baseUrl}: ${errorBody}`);
                }
                const aiData = await response.json();
                return {
                    classification: aiData.classification,
                    measurements: aiData.measurements,
                    constructionNotes: aiData.constructionNotes || [],
                    fabricSuggestions: aiData.fabricSuggestions || []
                };
            }
            catch (error) {
                lastError = error;
            }
        }
        throw lastError;
    }
    catch (error) {
        logger_1.logger.error('Failed to communicate with Python AI, returning fallback', error);
        return {
            classification: { type: 'Fallback Dress', silhouette: 'Standard', neckline: 'Crew', attributes: [], confidenceScore: 0.5 },
            measurements: [{ label: 'Chest', value: '90', confidence: 'Low' }],
            constructionNotes: ['Verify measurements manually due to AI fallback mode.'],
            fabricSuggestions: ['Cotton Blend']
        };
    }
};
exports.getAnalysisData = getAnalysisData;
const generateHumanPreview = async (imagePath, gender) => {
    logger_1.logger.info(`[AI Service] Generating human preview for ${imagePath} (${gender})`);
    try {
        const fullPath = resolveImagePath(imagePath);
        const fileBuffer = fs_1.default.readFileSync(fullPath);
        const baseUrls = getPythonAiBaseUrls();
        let imageBytes = null;
        let lastError = null;
        for (const baseUrl of baseUrls) {
            try {
                const blob = new Blob([fileBuffer], { type: guessMimeType(fullPath) });
                const formData = new FormData();
                formData.append('file', blob, path_1.default.basename(fullPath));
                formData.append('gender', gender);
                const response = await fetch(`${baseUrl}/generate-human-preview`, {
                    method: 'POST',
                    body: formData,
                });
                if (!response.ok) {
                    const errorBody = await response.text();
                    throw new Error(`Python preview generation failed (${response.status}) at ${baseUrl}: ${errorBody}`);
                }
                imageBytes = Buffer.from(await response.arrayBuffer());
                break;
            }
            catch (error) {
                lastError = error;
            }
        }
        if (!imageBytes) {
            throw lastError;
        }
        const generatedDir = path_1.default.resolve(process.cwd(), env_1.config.uploadDir.replace(/[/\\]+$/, ''), 'generated');
        if (!fs_1.default.existsSync(generatedDir)) {
            fs_1.default.mkdirSync(generatedDir, { recursive: true });
        }
        const fileName = `human-preview-${gender}-${Date.now()}-${crypto_1.default.randomBytes(4).toString('hex')}.png`;
        const savedPath = path_1.default.join(generatedDir, fileName);
        fs_1.default.writeFileSync(savedPath, imageBytes);
        return `/uploads/generated/${fileName}`;
    }
    catch (error) {
        logger_1.logger.error('Failed to generate human preview image', error);
        return null;
    }
};
exports.generateHumanPreview = generateHumanPreview;
