"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRealHumanPreview = exports.getSuggestions = exports.analyzeDesign = void 0;
const ai_service_1 = require("../services/ai.service");
const logger_1 = require("../utils/logger");
const project_model_1 = require("../models/project.model");
const fitting_model_1 = require("../models/fitting.model");
const analyzeDesign = async (req, res, next) => {
    try {
        const { projectId } = req.body;
        if (!projectId) {
            return res.status(400).json({ success: false, error: 'projectId is required' });
        }
        const project = await project_model_1.Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }
        logger_1.logger.info(`Starting analysis for project: ${projectId}`);
        // Fetch from actual Python FastAPI Server
        const aiResponse = await (0, ai_service_1.getAnalysisData)(project.originalImage);
        // Use atomic update to avoid VersionError when users trigger analyze twice quickly.
        const updatedProject = await project_model_1.Project.findByIdAndUpdate(projectId, {
            $set: {
                classification: aiResponse.classification,
                measurements: aiResponse.measurements,
                constructionNotes: aiResponse.constructionNotes || ['Lined bodice recommended for structure'],
                fabricSuggestions: aiResponse.fabricSuggestions || ['Crepe'],
                status: 'completed',
                name: aiResponse.classification?.type || 'AI Tailored Design',
            },
        }, { new: true });
        if (!updatedProject) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }
        res.status(200).json({
            success: true,
            data: updatedProject
        });
    }
    catch (error) {
        next(error);
    }
};
exports.analyzeDesign = analyzeDesign;
const getSuggestions = async (req, res, next) => {
    try {
        const suggestions = [
            { id: '1', title: 'Open-Back Midi Dress', tags: ['V-Neck', 'Cap Sleeve'] },
            { id: '2', title: 'Wrap Bodycon Dress', tags: ['Deep-V', 'Sleeveless'] },
            { id: '3', title: 'Structured Shift Dress', tags: ['Square Neck', '3/4 Sleeve'] },
        ];
        res.status(200).json({ success: true, data: suggestions });
    }
    catch (error) {
        next(error);
    }
};
exports.getSuggestions = getSuggestions;
const generateRealHumanPreview = async (req, res, next) => {
    try {
        const { projectId, designRequestId, gender } = req.body;
        if (!projectId && !designRequestId) {
            return res.status(400).json({ success: false, error: 'projectId or designRequestId is required' });
        }
        const selectedGender = gender === 'male' ? 'male' : 'female';
        if (designRequestId) {
            const designRequest = await fitting_model_1.DesignRequest.findById(designRequestId);
            if (!designRequest) {
                return res.status(404).json({ success: false, error: 'Design request not found' });
            }
            const bodyScan = await fitting_model_1.BodyScanSession.findById(designRequest.bodyScanSessionId);
            const previewSourceImage = bodyScan?.frontImageUrl || designRequest.designImageUrl;
            const generatedImage = await (0, ai_service_1.generateHumanPreview)(previewSourceImage, selectedGender);
            if (!generatedImage) {
                return res.status(502).json({ success: false, error: 'Failed to generate preview image' });
            }
            const updatedDesignRequest = await fitting_model_1.DesignRequest.findByIdAndUpdate(designRequestId, { $set: { humanPreviewImage: generatedImage } }, { new: true });
            return res.status(200).json({ success: true, data: updatedDesignRequest });
        }
        const project = await project_model_1.Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }
        const generatedImage = await (0, ai_service_1.generateHumanPreview)(project.originalImage, selectedGender);
        if (!generatedImage) {
            return res.status(502).json({ success: false, error: 'Failed to generate preview image' });
        }
        const updatedProject = await project_model_1.Project.findByIdAndUpdate(projectId, { $set: { humanPreviewImage: generatedImage } }, { new: true });
        res.status(200).json({ success: true, data: updatedProject });
    }
    catch (error) {
        next(error);
    }
};
exports.generateRealHumanPreview = generateRealHumanPreview;
