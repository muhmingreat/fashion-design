import { Request, Response, NextFunction } from 'express';
import { buildTailorPackPDF } from '../services/pdf.service';
import { logger } from '../utils/logger';
import { Project } from '../models/project.model';
import { DesignRequest } from '../models/fitting.model';

const cmToInches = (value: number) => Math.round((value / 2.54) * 100) / 100;

export const generateTailorPack = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { projectId, designRequestId } = req.body as { projectId?: string; designRequestId?: string };

    if (!projectId && !designRequestId) {
      return res.status(400).json({ success: false, error: 'projectId or designRequestId is required' });
    }

    if (designRequestId) {
      const designRequest = await DesignRequest.findById(designRequestId);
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

      logger.info(`Generating Tailor Pack PDF for design request: ${designRequest._id}`);

      const pdfBuffer = await buildTailorPackPDF({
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

    const resolvedProjectId = projectId as string;
    const project = await Project.findById(resolvedProjectId);
    if (!project || project.status !== 'completed' || !project.classification || !project.measurements) {
      return res.status(400).json({ success: false, error: 'Project is not fully analyzed yet' });
    }

    logger.info(`Generating Tailor Pack PDF for project: ${resolvedProjectId}`);

    const pdfBuffer = await buildTailorPackPDF({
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
  } catch (error) {
    next(error);
  }
};
