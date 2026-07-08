import mongoose, { Document, Schema } from 'mongoose';

export type GenderFitProfile = 'male' | 'female' | 'unisex';
export type ScanStatus = 'pending' | 'processed' | 'failed';
export type FitType = 'slim' | 'regular' | 'relaxed' | 'oversized';

export interface IUserProfile extends Document {
  fullName?: string;
  genderFitProfile: GenderFitProfile;
  heightCm: number;
  weightKg?: number;
  ageRange?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBodyScanSession extends Document {
  userId: mongoose.Types.ObjectId;
  frontImageUrl: string;
  sideImageUrl?: string;
  backImageUrl?: string;
  poseCheckPassed: boolean;
  lightingCheckPassed: boolean;
  imageQualityScore: number;
  qualityScores: Record<string, number>;
  keypoints: Record<string, unknown>;
  bodyMeasurements: Record<string, number>;
  measurementConfidence: Record<string, number>;
  status: ScanStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface IDesignRequest extends Document {
  userId: mongoose.Types.ObjectId;
  bodyScanSessionId: mongoose.Types.ObjectId;
  designImageUrl: string;
  humanPreviewImage?: string;
  garmentCategory: string;
  fitType: FitType;
  styleType: string;
  preferences: Record<string, unknown>;
  designMeasurements: Record<string, number>;
  finalMeasurements: Record<string, number>;
  appliedEaseRules: Record<string, number>;
  createdAt: Date;
  updatedAt: Date;
}

export interface IFitFeedback extends Document {
  designRequestId: mongoose.Types.ObjectId;
  fitRating: number;
  tightAreas: string[];
  looseAreas: string[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserProfileSchema = new Schema<IUserProfile>(
  {
    fullName: { type: String },
    genderFitProfile: { type: String, enum: ['male', 'female', 'unisex'], required: true },
    heightCm: { type: Number, required: true, min: 100, max: 250 },
    weightKg: { type: Number, min: 20, max: 350 },
    ageRange: { type: String },
  },
  { timestamps: true }
);

const BodyScanSessionSchema = new Schema<IBodyScanSession>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'UserProfile', required: true, index: true },
    frontImageUrl: { type: String, required: true },
    sideImageUrl: { type: String },
    backImageUrl: { type: String },
    poseCheckPassed: { type: Boolean, default: false },
    lightingCheckPassed: { type: Boolean, default: false },
    imageQualityScore: { type: Number, default: 0, min: 0, max: 1 },
    qualityScores: { type: Schema.Types.Mixed, default: {} },
    keypoints: { type: Schema.Types.Mixed, default: {} },
    bodyMeasurements: { type: Schema.Types.Mixed, default: {} },
    measurementConfidence: { type: Schema.Types.Mixed, default: {} },
    status: { type: String, enum: ['pending', 'processed', 'failed'], default: 'pending', index: true },
  },
  { timestamps: true }
);

const DesignRequestSchema = new Schema<IDesignRequest>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'UserProfile', required: true, index: true },
    bodyScanSessionId: { type: Schema.Types.ObjectId, ref: 'BodyScanSession', required: true, index: true },
    designImageUrl: { type: String, required: true },
    humanPreviewImage: { type: String },
    garmentCategory: { type: String, required: true },
    fitType: { type: String, enum: ['slim', 'regular', 'relaxed', 'oversized'], required: true },
    styleType: { type: String, required: true },
    preferences: { type: Schema.Types.Mixed, default: {} },
    designMeasurements: { type: Schema.Types.Mixed, default: {} },
    finalMeasurements: { type: Schema.Types.Mixed, default: {} },
    appliedEaseRules: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

const FitFeedbackSchema = new Schema<IFitFeedback>(
  {
    designRequestId: { type: Schema.Types.ObjectId, ref: 'DesignRequest', required: true, index: true },
    fitRating: { type: Number, required: true, min: 1, max: 5 },
    tightAreas: { type: [String], default: [] },
    looseAreas: { type: [String], default: [] },
    notes: { type: String },
  },
  { timestamps: true }
);

export const UserProfile = mongoose.model<IUserProfile>('UserProfile', UserProfileSchema);
export const BodyScanSession = mongoose.model<IBodyScanSession>('BodyScanSession', BodyScanSessionSchema);
export const DesignRequest = mongoose.model<IDesignRequest>('DesignRequest', DesignRequestSchema);
export const FitFeedback = mongoose.model<IFitFeedback>('FitFeedback', FitFeedbackSchema);
