import { Router } from 'express';
import { uploadMiddleware } from '../middleware/upload';
import { uploadImage } from '../controllers/upload.controller';
import { analyzeDesign, generateRealHumanPreview, getSuggestions } from '../controllers/analysis.controller';
import { generateTailorPack } from '../controllers/pdf.controller';
import { getProjects, getProjectById, deleteProject } from '../controllers/project.controller';
import {
  createDesignMeasurement,
  createUserProfile,
  finalizeDesignMeasurements,
  getDesignRequestById,
  processBodyScan,
  submitFitFeedback,
  uploadBodyScan,
} from '../controllers/fitting.controller';

const router = Router();

// Upload Endpoints
router.post('/upload-image', uploadMiddleware.single('image'), uploadImage);

// Analysis Endpoints
router.post('/analyze-design', analyzeDesign);
router.post('/generate-human-preview', generateRealHumanPreview);
router.get('/design-results', getSuggestions);

// Document Generation Endpoint
router.post('/generate-tailor-pack', generateTailorPack);

// Project Endpoints for Dashboard
router.get('/projects', getProjects);
router.get('/projects/:id', getProjectById);
router.delete('/projects/:id', deleteProject);

// Measurement Flow Endpoints
router.post('/profiles', createUserProfile);
router.post(
  '/body-scan/upload',
  uploadMiddleware.fields([
    { name: 'frontImage', maxCount: 1 },
    { name: 'sideImage', maxCount: 1 },
    { name: 'backImage', maxCount: 1 },
  ]),
  uploadBodyScan
);
router.post('/body-scan/process', processBodyScan);
router.post('/design/measure', uploadMiddleware.fields([{ name: 'designImage', maxCount: 1 }]), createDesignMeasurement);
router.get('/design/:id', getDesignRequestById);
router.post('/design/finalize', finalizeDesignMeasurements);
router.post('/fit-feedback', submitFitFeedback);

export default router;
