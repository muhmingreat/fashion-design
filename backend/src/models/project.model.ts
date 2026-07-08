import mongoose, { Schema, Document } from 'mongoose';

export interface IGarmentClassification {
  type: string;
  silhouette: string;
  neckline: string;
  attributes: string[];
  confidenceScore: number;
}

export interface IMeasurement {
  label: string;
  value: string;
  confidence: 'High' | 'Medium' | 'Low';
}

export interface IProject extends Document {
  name: string;
  originalImage: string;
  humanPreviewImage?: string;
  status: 'processing' | 'completed' | 'failed';
  classification?: IGarmentClassification;
  measurements?: IMeasurement[];
  constructionNotes?: string[];
  fabricSuggestions?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const MeasurementSchema = new Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
  confidence: { type: String, enum: ['High', 'Medium', 'Low'], required: true }
}, { _id: false });

const ProjectSchema: Schema = new Schema({
  name: { type: String, required: true, default: 'Untitled Design' },
  originalImage: { type: String, required: true },
  humanPreviewImage: { type: String },
  status: { type: String, enum: ['processing', 'completed', 'failed'], default: 'processing' },
  classification: {
    type: { type: String },
    silhouette: { type: String },
    neckline: { type: String },
    attributes: [String],
    confidenceScore: { type: Number }
  },
  measurements: [MeasurementSchema],
  constructionNotes: [String],
  fabricSuggestions: [String]
}, { 
  timestamps: true 
});

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
