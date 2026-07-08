"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProject = exports.getProjectById = exports.getProjects = void 0;
const project_model_1 = require("../models/project.model");
const getProjects = async (req, res, next) => {
    try {
        const projects = await project_model_1.Project.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: projects });
    }
    catch (error) {
        next(error);
    }
};
exports.getProjects = getProjects;
const getProjectById = async (req, res, next) => {
    try {
        const project = await project_model_1.Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }
        res.status(200).json({ success: true, data: project });
    }
    catch (error) {
        next(error);
    }
};
exports.getProjectById = getProjectById;
const deleteProject = async (req, res, next) => {
    try {
        const project = await project_model_1.Project.findByIdAndDelete(req.params.id);
        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }
        res.status(200).json({ success: true, message: 'Project deleted' });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteProject = deleteProject;
