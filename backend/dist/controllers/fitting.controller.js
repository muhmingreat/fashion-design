"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDesignRequestById = exports.submitFitFeedback = exports.finalizeDesignMeasurements = exports.createDesignMeasurement = exports.processBodyScan = exports.uploadBodyScan = exports.createUserProfile = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const fitting_model_1 = require("../models/fitting.model");
const measurement_service_1 = require("../services/measurement.service");
const parseJSON = (value) => {
    if (!value || typeof value !== 'string')
        return {};
    try {
        return JSON.parse(value);
    }
    catch {
        return {};
    }
};
const createUserProfile = async (req, res, next) => {
    try {
        const { fullName, genderFitProfile, heightCm, heightUnit, weightKg, ageRange } = req.body;
        if (!genderFitProfile || !heightCm) {
            return res.status(400).json({ success: false, error: 'genderFitProfile and heightCm are required' });
        }
        const numericHeight = Number(heightCm);
        const normalizedHeightCm = heightUnit === 'in'
            ? Number((numericHeight * 2.54).toFixed(2))
            : numericHeight;
        const profile = await fitting_model_1.UserProfile.create({
            fullName,
            genderFitProfile,
            heightCm: normalizedHeightCm,
            weightKg: weightKg ? Number(weightKg) : undefined,
            ageRange,
        });
        return res.status(201).json({ success: true, data: profile });
    }
    catch (error) {
        return next(error);
    }
};
exports.createUserProfile = createUserProfile;
const uploadBodyScan = async (req, res, next) => {
    try {
        const { userId } = req.body;
        if (!userId) {
            return res.status(400).json({ success: false, error: 'userId is required' });
        }
        if (!mongoose_1.default.isValidObjectId(userId)) {
            return res.status(400).json({ success: false, error: 'userId is invalid' });
        }
        const profile = await fitting_model_1.UserProfile.findById(userId);
        if (!profile) {
            return res.status(404).json({ success: false, error: 'User profile not found' });
        }
        const files = req.files;
        const frontImage = files?.frontImage?.[0];
        const sideImage = files?.sideImage?.[0];
        const backImage = files?.backImage?.[0];
        if (!frontImage) {
            return res.status(400).json({ success: false, error: 'frontImage is required' });
        }
        const qualityScores = {
            lighting: Number(req.body.lightingScore ?? 0.85),
            framing: Number(req.body.framingScore ?? 0.88),
            sharpness: Number(req.body.sharpnessScore ?? 0.84),
        };
        const imageQualityScore = Number(((qualityScores.lighting + qualityScores.framing + qualityScores.sharpness) / 3).toFixed(2));
        const session = await fitting_model_1.BodyScanSession.create({
            userId: profile._id,
            frontImageUrl: `/uploads/${frontImage.filename}`,
            sideImageUrl: sideImage ? `/uploads/${sideImage.filename}` : undefined,
            backImageUrl: backImage ? `/uploads/${backImage.filename}` : undefined,
            poseCheckPassed: true,
            lightingCheckPassed: qualityScores.lighting >= 0.75,
            imageQualityScore,
            qualityScores,
            keypoints: {},
            bodyMeasurements: {},
            measurementConfidence: {},
            status: 'pending',
        });
        return res.status(201).json({ success: true, data: session });
    }
    catch (error) {
        return next(error);
    }
};
exports.uploadBodyScan = uploadBodyScan;
const processBodyScan = async (req, res, next) => {
    try {
        const { bodyScanSessionId } = req.body;
        if (!bodyScanSessionId) {
            return res.status(400).json({ success: false, error: 'bodyScanSessionId is required' });
        }
        const scan = await fitting_model_1.BodyScanSession.findById(bodyScanSessionId);
        if (!scan) {
            return res.status(404).json({ success: false, error: 'Body scan session not found' });
        }
        const profile = await fitting_model_1.UserProfile.findById(scan.userId);
        if (!profile) {
            return res.status(404).json({ success: false, error: 'User profile not found' });
        }
        const measurements = (0, measurement_service_1.estimateBodyMeasurements)(profile.heightCm, profile.genderFitProfile);
        const confidence = (0, measurement_service_1.estimateConfidence)(Boolean(scan.sideImageUrl), scan.imageQualityScore);
        scan.bodyMeasurements = measurements;
        scan.measurementConfidence = confidence;
        scan.keypoints = {
            poseModel: 'mock-v1',
            hasFrontView: Boolean(scan.frontImageUrl),
            hasSideView: Boolean(scan.sideImageUrl),
            hasBackView: Boolean(scan.backImageUrl),
        };
        scan.status = 'processed';
        await scan.save();
        return res.status(200).json({
            success: true,
            data: {
                status: scan.status,
                bodyMeasurements: scan.bodyMeasurements,
                confidence: scan.measurementConfidence,
            },
        });
    }
    catch (error) {
        return next(error);
    }
};
exports.processBodyScan = processBodyScan;
const createDesignMeasurement = async (req, res, next) => {
    try {
        const { userId, bodyScanSessionId, garmentCategory, fitType, styleType, easePreference, designImageUrl, } = req.body;
        if (!userId || !bodyScanSessionId || !garmentCategory || !fitType || !styleType) {
            return res.status(400).json({
                success: false,
                error: 'userId, bodyScanSessionId, garmentCategory, fitType and styleType are required',
            });
        }
        const scan = await fitting_model_1.BodyScanSession.findById(bodyScanSessionId);
        if (!scan || scan.status !== 'processed') {
            return res.status(400).json({ success: false, error: 'Body scan must exist and be processed first' });
        }
        const fileMap = req.files;
        const designFile = fileMap?.designImage?.[0];
        const parsedPreferences = parseJSON(req.body.preferences);
        const fallbackDesignUrl = designImageUrl || (designFile ? `/uploads/${designFile.filename}` : '');
        if (!fallbackDesignUrl) {
            return res.status(400).json({ success: false, error: 'designImage (file) or designImageUrl is required' });
        }
        const numericEasePreference = easePreference !== undefined ? Number(easePreference) : undefined;
        const { designMeasurements, appliedEaseRules } = (0, measurement_service_1.calculateDesignMeasurements)({
            bodyMeasurements: scan.bodyMeasurements,
            garmentCategory,
            fitType,
            styleType,
            easeOverride: Number.isFinite(numericEasePreference) ? numericEasePreference : undefined,
        });
        const request = await fitting_model_1.DesignRequest.create({
            userId,
            bodyScanSessionId,
            designImageUrl: fallbackDesignUrl,
            garmentCategory,
            fitType,
            styleType,
            preferences: parsedPreferences,
            designMeasurements,
            finalMeasurements: designMeasurements,
            appliedEaseRules,
        });
        return res.status(201).json({
            success: true,
            data: {
                designRequestId: request._id,
                designMeasurements: request.designMeasurements,
                appliedEaseRules: request.appliedEaseRules,
            },
        });
    }
    catch (error) {
        return next(error);
    }
};
exports.createDesignMeasurement = createDesignMeasurement;
const finalizeDesignMeasurements = async (req, res, next) => {
    try {
        const { designRequestId, finalMeasurements } = req.body;
        if (!designRequestId || !finalMeasurements || typeof finalMeasurements !== 'object') {
            return res.status(400).json({ success: false, error: 'designRequestId and finalMeasurements are required' });
        }
        const updated = await fitting_model_1.DesignRequest.findByIdAndUpdate(designRequestId, { $set: { finalMeasurements } }, { new: true });
        if (!updated) {
            return res.status(404).json({ success: false, error: 'Design request not found' });
        }
        return res.status(200).json({ success: true, data: updated });
    }
    catch (error) {
        return next(error);
    }
};
exports.finalizeDesignMeasurements = finalizeDesignMeasurements;
const submitFitFeedback = async (req, res, next) => {
    try {
        const { designRequestId, fitRating, tightAreas, looseAreas, notes } = req.body;
        if (!designRequestId || !fitRating) {
            return res.status(400).json({ success: false, error: 'designRequestId and fitRating are required' });
        }
        const feedback = await fitting_model_1.FitFeedback.create({
            designRequestId,
            fitRating,
            tightAreas: Array.isArray(tightAreas) ? tightAreas : [],
            looseAreas: Array.isArray(looseAreas) ? looseAreas : [],
            notes,
        });
        return res.status(201).json({ success: true, data: feedback });
    }
    catch (error) {
        return next(error);
    }
};
exports.submitFitFeedback = submitFitFeedback;
const getDesignRequestById = async (req, res, next) => {
    try {
        const designRequest = await fitting_model_1.DesignRequest.findById(req.params.id)
            .populate('userId')
            .populate('bodyScanSessionId');
        if (!designRequest) {
            return res.status(404).json({ success: false, error: 'Design request not found' });
        }
        return res.status(200).json({ success: true, data: designRequest });
    }
    catch (error) {
        return next(error);
    }
};
exports.getDesignRequestById = getDesignRequestById;
