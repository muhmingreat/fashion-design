import { Request, Response, NextFunction } from 'express';
import { generateHumanPreview, getAnalysisData } from '../services/ai.service';
import { logger } from '../utils/logger';
import { Project } from '../models/project.model';
import { BodyScanSession, DesignRequest } from '../models/fitting.model';

export const analyzeDesign = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { projectId } = req.body;
    
    if (!projectId) {
      return res.status(400).json({ success: false, error: 'projectId is required' });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }

    logger.info(`Starting analysis for project: ${projectId}`);

    // Fetch from actual Python FastAPI Server
    const aiResponse = await getAnalysisData(project.originalImage);

    // Use atomic update to avoid VersionError when users trigger analyze twice quickly.
    const updatedProject = await Project.findByIdAndUpdate(
      projectId,
      {
        $set: {
          classification: aiResponse.classification as any,
          measurements: aiResponse.measurements as any,
          constructionNotes: (aiResponse as any).constructionNotes || ['Lined bodice recommended for structure'],
          fabricSuggestions: (aiResponse as any).fabricSuggestions || ['Crepe'],
          status: 'completed',
          name: aiResponse.classification?.type || 'AI Tailored Design',
        },
      },
      { new: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }

    res.status(200).json({
      success: true,
      data: updatedProject
    })

  } catch (error) {
    next(error);
  }
};

export const getSuggestions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const suggestions = [
      { id: '1', title: 'Open-Back Midi Dress', tags: ['V-Neck', 'Cap Sleeve'] },
      { id: '2', title: 'Wrap Bodycon Dress', tags: ['Deep-V', 'Sleeveless'] },
      { id: '3', title: 'Structured Shift Dress', tags: ['Square Neck', '3/4 Sleeve'] },
    ];

    res.status(200).json({ success: true, data: suggestions });
  } catch (error) {
    next(error);
  }
};

export const generateRealHumanPreview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { projectId, designRequestId, gender } = req.body as {
      projectId?: string;
      designRequestId?: string;
      gender?: 'male' | 'female';
    };
    if (!projectId && !designRequestId) {
      return res.status(400).json({ success: false, error: 'projectId or designRequestId is required' });
    }

    const selectedGender: 'male' | 'female' = gender === 'male' ? 'male' : 'female';
    if (designRequestId) {
      const designRequest = await DesignRequest.findById(designRequestId);
      if (!designRequest) {
        return res.status(404).json({ success: false, error: 'Design request not found' });
      }

      const bodyScan = await BodyScanSession.findById(designRequest.bodyScanSessionId);
      const previewSourceImage = bodyScan?.frontImageUrl || designRequest.designImageUrl;
      const generatedImage = await generateHumanPreview(previewSourceImage, selectedGender);
      if (!generatedImage) {
        return res.status(502).json({ success: false, error: 'Failed to generate preview image' });
      }

      const updatedDesignRequest = await DesignRequest.findByIdAndUpdate(
        designRequestId,
        { $set: { humanPreviewImage: generatedImage } },
        { new: true }
      );

      return res.status(200).json({ success: true, data: updatedDesignRequest });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }

    const generatedImage = await generateHumanPreview(project.originalImage, selectedGender);
    if (!generatedImage) {
      return res.status(502).json({ success: false, error: 'Failed to generate preview image' });
    }

    const updatedProject = await Project.findByIdAndUpdate(
      projectId,
      { $set: { humanPreviewImage: generatedImage } },
      { new: true }
    );

    res.status(200).json({ success: true, data: updatedProject });
  } catch (error) {
    next(error);
  }
};
