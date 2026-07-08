"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildTailorPackPDF = void 0;
const pdfkit_1 = __importDefault(require("pdfkit"));
const logger_1 = require("../utils/logger");
const buildTailorPackPDF = (data) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new pdfkit_1.default({ margin: 50 });
            const buffers = [];
            doc.on('data', (chunk) => buffers.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(buffers)));
            // Branding / Header
            doc.fontSize(24).font('Helvetica-Bold').fillColor('#4F46E5').text('Stitch', { continued: true });
            doc.fillColor('#111827').text('Spec');
            doc.fontSize(10).fillColor('#6B7280').text('Production Brief', { align: 'right' });
            doc.moveDown(2);
            // Garment Info
            doc.fontSize(16).fillColor('#111827').text(data.garmentType);
            doc.moveDown(1);
            doc.moveTo(50, doc.y).lineTo(550, doc.y).strokeColor('#E5E7EB').stroke();
            doc.moveDown();
            // Measurements
            doc.fontSize(12).text('ESTIMATED MEASUREMENTS');
            doc.moveDown(0.5);
            data.measurements.forEach(m => {
                doc.fontSize(10).fillColor('#374151')
                    .text(`${m.label}: `, { continued: true })
                    .font('Helvetica-Bold').text(`${m.value} `)
                    .font('Helvetica').fillColor('#10B981').text(`[${m.confidence} Confidence]`);
            });
            doc.moveDown(2);
            // Notes
            doc.fontSize(12).fillColor('#111827').text('CONSTRUCTION NOTES');
            doc.moveDown(0.5);
            data.notes.forEach(note => {
                doc.fontSize(10).fillColor('#374151').text(`• ${note}`);
            });
            doc.moveDown(2);
            // Fabric
            doc.fontSize(12).fillColor('#111827').text('FABRIC SUGGESTIONS');
            doc.moveDown(0.5);
            doc.fontSize(10).fillColor('#374151').text(data.fabricSuggestions.join(' · '));
            // Footer
            doc.fontSize(8).fillColor('#9CA3AF').text(`Generated automatically by StitchSpec AI • ${new Date().toLocaleDateString()}`, 50, 700, { align: 'center' });
            doc.end();
        }
        catch (err) {
            logger_1.logger.error('Error generating PDF', err);
            reject(err);
        }
    });
};
exports.buildTailorPackPDF = buildTailorPackPDF;
