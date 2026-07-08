import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { logger } from '../utils/logger';
import { config } from '../config/env';

const guessMimeType = (filePath: string) => {
  const extension = path.extname(filePath).toLowerCase();
  if (extension === '.png') return 'image/png';
  if (extension === '.webp') return 'image/webp';
  return 'image/jpeg';
};

const resolveImagePath = (imagePath: string) => {
  const sanitizedImagePath = imagePath.replace(/^[/\\]+/, '');
  const normalizedUploadDir = config.uploadDir.replace(/[/\\]+$/, '');
  const fileName = path.basename(sanitizedImagePath);
  const candidates = [
    path.resolve(process.cwd(), sanitizedImagePath),
    path.resolve(process.cwd(), normalizedUploadDir, fileName),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(`Image not found. Tried: ${candidates.join(', ')}`);
};

const getPythonAiBaseUrls = () => {
  const urls = new Set<string>();
  urls.add(config.pythonAiUrl.replace(/\/+$/, ''));
  urls.add('http://127.0.0.1:8001');
  urls.add('http://localhost:8001');
  urls.add('http://127.0.0.1:8000');
  urls.add('http://localhost:8000');
  return Array.from(urls);
};

export const getAnalysisData = async (imagePath: string) => {
  logger.info(`[AI Service] Sending garment to Python AI: ${imagePath}`);
  
  try {
    const fullPath = resolveImagePath(imagePath);
    const fileBuffer = fs.readFileSync(fullPath);
    const baseUrls = getPythonAiBaseUrls();
    let lastError: unknown = null;

    for (const baseUrl of baseUrls) {
      try {
        const blob = new Blob([fileBuffer], { type: guessMimeType(fullPath) });
        const formData = new FormData();
        formData.append('file', blob, path.basename(fullPath));

        const response = await fetch(`${baseUrl}/analyze-garment`, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const errorBody = await response.text();
          throw new Error(`Python AI service failed (${response.status}) at ${baseUrl}: ${errorBody}`);
        }

        const aiData = await response.json();
        return {
          classification: aiData.classification,
          measurements: aiData.measurements,
          constructionNotes: aiData.constructionNotes || [],
          fabricSuggestions: aiData.fabricSuggestions || []
        };
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError;

  } catch (error) {
    logger.error('Failed to communicate with Python AI, returning fallback', error);
    return {
      classification: { type: 'Fallback Dress', silhouette: 'Standard', neckline: 'Crew', attributes: [], confidenceScore: 0.5 },
      measurements: [{ label: 'Chest', value: '90', confidence: 'Low' }],
      constructionNotes: ['Verify measurements manually due to AI fallback mode.'],
      fabricSuggestions: ['Cotton Blend']
    }
  }
};

export const generateHumanPreview = async (imagePath: string, gender: 'male' | 'female') => {
  logger.info(`[AI Service] Generating human preview for ${imagePath} (${gender})`);

  try {
    const fullPath = resolveImagePath(imagePath);
    const fileBuffer = fs.readFileSync(fullPath);
    const baseUrls = getPythonAiBaseUrls();
    let imageBytes: Buffer | null = null;
    let lastError: unknown = null;

    for (const baseUrl of baseUrls) {
      try {
        const blob = new Blob([fileBuffer], { type: guessMimeType(fullPath) });
        const formData = new FormData();
        formData.append('file', blob, path.basename(fullPath));
        formData.append('gender', gender);

        const response = await fetch(`${baseUrl}/generate-human-preview`, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const errorBody = await response.text();
          throw new Error(`Python preview generation failed (${response.status}) at ${baseUrl}: ${errorBody}`);
        }

        imageBytes = Buffer.from(await response.arrayBuffer());
        break;
      } catch (error) {
        lastError = error;
      }
    }

    if (!imageBytes) {
      throw lastError;
    }

    const generatedDir = path.resolve(process.cwd(), config.uploadDir.replace(/[/\\]+$/, ''), 'generated');
    if (!fs.existsSync(generatedDir)) {
      fs.mkdirSync(generatedDir, { recursive: true });
    }

    const fileName = `human-preview-${gender}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.png`;
    const savedPath = path.join(generatedDir, fileName);
    fs.writeFileSync(savedPath, imageBytes);

    return `/uploads/generated/${fileName}`;
  } catch (error) {
    logger.error('Failed to generate human preview image', error);
    return null;
  }
};
