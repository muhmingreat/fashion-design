import { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { BodyScanSession, DesignRequest, FitFeedback, FitType, UserProfile } from '../models/fitting.model';
import { calculateDesignMeasurements, estimateBodyMeasurements, estimateConfidence } from '../services/measurement.service';

const parseJSON = (value: unknown) => {
  if (!value || typeof value !== 'string') return {};
  try {
    return JSON.parse(value);
  } catch {
    return {};
  }
};

export const createUserProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { fullName, genderFitProfile, heightCm, heightUnit, weightKg, ageRange } = req.body as {
      fullName?: string;
      genderFitProfile?: string;
      heightCm?: number | string;
      heightUnit?: 'cm' | 'in';
      weightKg?: number | string;
      ageRange?: string;
    };

    if (!genderFitProfile || !heightCm) {
      return res.status(400).json({ success: false, error: 'genderFitProfile and heightCm are required' });
    }

    const numericHeight = Number(heightCm);
    const normalizedHeightCm = heightUnit === 'in'
      ? Number((numericHeight * 2.54).toFixed(2))
      : numericHeight;

    const profile = await UserProfile.create({
      fullName,
      genderFitProfile,
      heightCm: normalizedHeightCm,
      weightKg: weightKg ? Number(weightKg) : undefined,
      ageRange,
    });

    return res.status(201).json({ success: true, data: profile });
  } catch (error) {
    return next(error);
  }
};

export const uploadBodyScan = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.body as { userId?: string };
    if (!userId) {
      return res.status(400).json({ success: false, error: 'userId is required' });
    }
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, error: 'userId is invalid' });
    }

    const profile = await UserProfile.findById(userId);
    if (!profile) {
      return res.status(404).json({ success: false, error: 'User profile not found' });
    }

    const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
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

    const session = await BodyScanSession.create({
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
  } catch (error) {
    return next(error);
  }
};

export const processBodyScan = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { bodyScanSessionId } = req.body as { bodyScanSessionId?: string };
    if (!bodyScanSessionId) {
      return res.status(400).json({ success: false, error: 'bodyScanSessionId is required' });
    }

    const scan = await BodyScanSession.findById(bodyScanSessionId);
    if (!scan) {
      return res.status(404).json({ success: false, error: 'Body scan session not found' });
    }

    const profile = await UserProfile.findById(scan.userId);
    if (!profile) {
      return res.status(404).json({ success: false, error: 'User profile not found' });
    }

    const measurements = estimateBodyMeasurements(profile.heightCm, profile.genderFitProfile);
    const confidence = estimateConfidence(Boolean(scan.sideImageUrl), scan.imageQualityScore);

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
  } catch (error) {
    return next(error);
  }
};

export const createDesignMeasurement = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      userId,
      bodyScanSessionId,
      garmentCategory,
      fitType,
      styleType,
      easePreference,
      designImageUrl,
    } = req.body as {
      userId?: string;
      bodyScanSessionId?: string;
      garmentCategory?: string;
      fitType?: FitType;
      styleType?: string;
      easePreference?: number | string;
      designImageUrl?: string;
    };

    if (!userId || !bodyScanSessionId || !garmentCategory || !fitType || !styleType) {
      return res.status(400).json({
        success: false,
        error: 'userId, bodyScanSessionId, garmentCategory, fitType and styleType are required',
      });
    }

    const scan = await BodyScanSession.findById(bodyScanSessionId);
    if (!scan || scan.status !== 'processed') {
      return res.status(400).json({ success: false, error: 'Body scan must exist and be processed first' });
    }

    const fileMap = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
    const designFile = fileMap?.designImage?.[0];
    const parsedPreferences = parseJSON(req.body.preferences);
    const fallbackDesignUrl = designImageUrl || (designFile ? `/uploads/${designFile.filename}` : '');

    if (!fallbackDesignUrl) {
      return res.status(400).json({ success: false, error: 'designImage (file) or designImageUrl is required' });
    }

    const numericEasePreference = easePreference !== undefined ? Number(easePreference) : undefined;
    const { designMeasurements, appliedEaseRules } = calculateDesignMeasurements({
      bodyMeasurements: scan.bodyMeasurements as Record<string, number>,
      garmentCategory,
      fitType,
      styleType,
      easeOverride: Number.isFinite(numericEasePreference) ? numericEasePreference : undefined,
    });

    const request = await DesignRequest.create({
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
  } catch (error) {
    return next(error);
  }
};

export const finalizeDesignMeasurements = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { designRequestId, finalMeasurements } = req.body as {
      designRequestId?: string;
      finalMeasurements?: Record<string, number>;
    };

    if (!designRequestId || !finalMeasurements || typeof finalMeasurements !== 'object') {
      return res.status(400).json({ success: false, error: 'designRequestId and finalMeasurements are required' });
    }

    const updated = await DesignRequest.findByIdAndUpdate(
      designRequestId,
      { $set: { finalMeasurements } },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Design request not found' });
    }

    return res.status(200).json({ success: true, data: updated });
  } catch (error) {
    return next(error);
  }
};

export const submitFitFeedback = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { designRequestId, fitRating, tightAreas, looseAreas, notes } = req.body as {
      designRequestId?: string;
      fitRating?: number;
      tightAreas?: string[];
      looseAreas?: string[];
      notes?: string;
    };

    if (!designRequestId || !fitRating) {
      return res.status(400).json({ success: false, error: 'designRequestId and fitRating are required' });
    }

    const feedback = await FitFeedback.create({
      designRequestId,
      fitRating,
      tightAreas: Array.isArray(tightAreas) ? tightAreas : [],
      looseAreas: Array.isArray(looseAreas) ? looseAreas : [],
      notes,
    });

    return res.status(201).json({ success: true, data: feedback });
  } catch (error) {
    return next(error);
  }
};

export const getDesignRequestById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const designRequest = await DesignRequest.findById(req.params.id)
      .populate('userId')
      .populate('bodyScanSessionId');

    if (!designRequest) {
      return res.status(404).json({ success: false, error: 'Design request not found' });
    }

    return res.status(200).json({ success: true, data: designRequest });
  } catch (error) {
    return next(error);
  }
};
