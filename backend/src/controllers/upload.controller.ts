import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { Project } from '../models/project.model';

export const uploadImage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No image file uploaded' });
    }

    logger.info(`Image uploaded successfully: ${req.file.filename}`);

    const newProject = await Project.create({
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
  } catch (error) {
    next(error);
  }
};
