"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const upload_1 = require("../middleware/upload");
const upload_controller_1 = require("../controllers/upload.controller");
const analysis_controller_1 = require("../controllers/analysis.controller");
const pdf_controller_1 = require("../controllers/pdf.controller");
const project_controller_1 = require("../controllers/project.controller");
const fitting_controller_1 = require("../controllers/fitting.controller");
const router = (0, express_1.Router)();
// Upload Endpoints
router.post('/upload-image', upload_1.uploadMiddleware.single('image'), upload_controller_1.uploadImage);
// Analysis Endpoints
router.post('/analyze-design', analysis_controller_1.analyzeDesign);
router.post('/generate-human-preview', analysis_controller_1.generateRealHumanPreview);
router.get('/design-results', analysis_controller_1.getSuggestions);
// Document Generation Endpoint
router.post('/generate-tailor-pack', pdf_controller_1.generateTailorPack);
// Project Endpoints for Dashboard
router.get('/projects', project_controller_1.getProjects);
router.get('/projects/:id', project_controller_1.getProjectById);
router.delete('/projects/:id', project_controller_1.deleteProject);
// Measurement Flow Endpoints
router.post('/profiles', fitting_controller_1.createUserProfile);
router.post('/body-scan/upload', upload_1.uploadMiddleware.fields([
    { name: 'frontImage', maxCount: 1 },
    { name: 'sideImage', maxCount: 1 },
    { name: 'backImage', maxCount: 1 },
]), fitting_controller_1.uploadBodyScan);
router.post('/body-scan/process', fitting_controller_1.processBodyScan);
router.post('/design/measure', upload_1.uploadMiddleware.fields([{ name: 'designImage', maxCount: 1 }]), fitting_controller_1.createDesignMeasurement);
router.get('/design/:id', fitting_controller_1.getDesignRequestById);
router.post('/design/finalize', fitting_controller_1.finalizeDesignMeasurements);
router.post('/fit-feedback', fitting_controller_1.submitFitFeedback);
exports.default = router;
