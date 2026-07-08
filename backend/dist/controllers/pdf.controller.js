"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTailorPack = void 0;
const pdf_service_1 = require("../services/pdf.service");
const logger_1 = require("../utils/logger");
const project_model_1 = require("../models/project.model");
const fitting_model_1 = require("../models/fitting.model");
const cmToInches = (value) => Math.round((value / 2.54) * 100) / 100;
const generateTailorPack = async (req, res, next) => {
    try {
        const { projectId, designRequestId } = req.body;
        if (!projectId && !designRequestId) {
            return res.status(400).json({ success: false, error: 'projectId or designRequestId is required' });
        }
        if (designRequestId) {
            const designRequest = await fitting_model_1.DesignRequest.findById(designRequestId);
            if (!designRequest) {
                return res.status(404).json({ success: false, error: 'Design request not found' });
            }
            const measurementsSource = designRequest.finalMeasurements && Object.keys(designRequest.finalMeasurements).length > 0
                ? designRequest.finalMeasurements
                : designRequest.designMeasurements;
            const mappedMeasurements = Object.entries(measurementsSource || {}).map(([label, value]) => ({
                label,
                value: `${cmToInches(Number(value))} in`,
                confidence: 'High',
            }));
            logger_1.logger.info(`Generating Tailor Pack PDF for design request: ${designRequest._id}`);
            const pdfBuffer = await (0, pdf_service_1.buildTailorPackPDF)({
                garmentType: designRequest.garmentCategory,
                measurements: mappedMeasurements,
                fabricSuggestions: [`Style: ${designRequest.styleType}`, `Fit: ${designRequest.fitType}`],
                notes: ['Generated from body-scan and design-fit rule engine. Verify before production.'],
            });
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename=TailorPack_design_${designRequestId}.pdf`);
            res.setHeader('Content-Length', pdfBuffer.length);
            res.end(pdfBuffer);
            return;
        }
        const resolvedProjectId = projectId;
        const project = await project_model_1.Project.findById(resolvedProjectId);
        if (!project || project.status !== 'completed' || !project.classification || !project.measurements) {
            return res.status(400).json({ success: false, error: 'Project is not fully analyzed yet' });
        }
        logger_1.logger.info(`Generating Tailor Pack PDF for project: ${resolvedProjectId}`);
        const pdfBuffer = await (0, pdf_service_1.buildTailorPackPDF)({
            garmentType: project.classification.type,
            measurements: project.measurements.map(m => {
                const parsedValue = Number.parseFloat(String(m.value));
                const valueWithUnit = Number.isFinite(parsedValue) ? `${cmToInches(parsedValue)} in` : m.value;
                return { label: m.label, value: valueWithUnit, confidence: m.confidence };
            }),
            fabricSuggestions: project.fabricSuggestions || [],
            notes: project.constructionNotes || []
        });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=TailorPack_${resolvedProjectId}.pdf`);
        res.setHeader('Content-Length', pdfBuffer.length);
        res.end(pdfBuffer);
    }
    catch (error) {
        next(error);
    }
};
exports.generateTailorPack = generateTailorPack;
