"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImage = void 0;
const logger_1 = require("../utils/logger");
const project_model_1 = require("../models/project.model");
const uploadImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'No image file uploaded' });
        }
        logger_1.logger.info(`Image uploaded successfully: ${req.file.filename}`);
        const newProject = await project_model_1.Project.create({
            name: `Design - ${new Date().toLocaleDateString()}`,
            originalImage: `/uploads/${req.file.filename}`,
            status: 'processing'
        });
        res.status(201).json({
            success: true,
            data: {
                projectId: newProject._id,
                url: newProject.originalImage,
            }
        });
    }
    catch (error) {
        next(error);
    }
};
exports.uploadImage = uploadImage;
