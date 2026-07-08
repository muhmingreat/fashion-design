"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.FitFeedback = exports.DesignRequest = exports.BodyScanSession = exports.UserProfile = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const UserProfileSchema = new mongoose_1.Schema({
    fullName: { type: String },
    genderFitProfile: { type: String, enum: ['male', 'female', 'unisex'], required: true },
    heightCm: { type: Number, required: true, min: 100, max: 250 },
    weightKg: { type: Number, min: 20, max: 350 },
    ageRange: { type: String },
}, { timestamps: true });
const BodyScanSessionSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'UserProfile', required: true, index: true },
    frontImageUrl: { type: String, required: true },
    sideImageUrl: { type: String },
    backImageUrl: { type: String },
    poseCheckPassed: { type: Boolean, default: false },
    lightingCheckPassed: { type: Boolean, default: false },
    imageQualityScore: { type: Number, default: 0, min: 0, max: 1 },
    qualityScores: { type: mongoose_1.Schema.Types.Mixed, default: {} },
    keypoints: { type: mongoose_1.Schema.Types.Mixed, default: {} },
    bodyMeasurements: { type: mongoose_1.Schema.Types.Mixed, default: {} },
    measurementConfidence: { type: mongoose_1.Schema.Types.Mixed, default: {} },
    status: { type: String, enum: ['pending', 'processed', 'failed'], default: 'pending', index: true },
}, { timestamps: true });
const DesignRequestSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'UserProfile', required: true, index: true },
    bodyScanSessionId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'BodyScanSession', required: true, index: true },
    designImageUrl: { type: String, required: true },
    humanPreviewImage: { type: String },
    garmentCategory: { type: String, required: true },
    fitType: { type: String, enum: ['slim', 'regular', 'relaxed', 'oversized'], required: true },
    styleType: { type: String, required: true },
    preferences: { type: mongoose_1.Schema.Types.Mixed, default: {} },
    designMeasurements: { type: mongoose_1.Schema.Types.Mixed, default: {} },
    finalMeasurements: { type: mongoose_1.Schema.Types.Mixed, default: {} },
    appliedEaseRules: { type: mongoose_1.Schema.Types.Mixed, default: {} },
}, { timestamps: true });
const FitFeedbackSchema = new mongoose_1.Schema({
    designRequestId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'DesignRequest', required: true, index: true },
    fitRating: { type: Number, required: true, min: 1, max: 5 },
    tightAreas: { type: [String], default: [] },
    looseAreas: { type: [String], default: [] },
    notes: { type: String },
}, { timestamps: true });
exports.UserProfile = mongoose_1.default.model('UserProfile', UserProfileSchema);
exports.BodyScanSession = mongoose_1.default.model('BodyScanSession', BodyScanSessionSchema);
exports.DesignRequest = mongoose_1.default.model('DesignRequest', DesignRequestSchema);
exports.FitFeedback = mongoose_1.default.model('FitFeedback', FitFeedbackSchema);
