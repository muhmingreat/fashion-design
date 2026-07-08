"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateDesignMeasurements = exports.estimateConfidence = exports.estimateBodyMeasurements = void 0;
const round1 = (value) => Math.round(value * 10) / 10;
const fitEase = {
    slim: 2,
    regular: 4,
    relaxed: 6,
    oversized: 10,
};
const garmentBaseKeys = {
    shirt: ['chest', 'waist', 'shoulder', 'sleeve'],
    trouser: ['waist', 'hip', 'inseam', 'thigh'],
    dress: ['chest', 'waist', 'hip', 'dressLength'],
    gown: ['chest', 'waist', 'hip', 'dressLength'],
    jacket: ['chest', 'waist', 'shoulder', 'sleeve'],
};
const styleBonus = (styleType) => {
    const value = styleType.toLowerCase();
    if (value === 'bridal')
        return 1.5;
    if (value === 'native')
        return 1;
    if (value === 'corporate' || value === 'formal')
        return 0.5;
    return 0;
};
const estimateBodyMeasurements = (heightCm, gender) => {
    const genderFactor = gender === 'male' ? 1.04 : gender === 'female' ? 1 : 1.02;
    const h = heightCm * genderFactor;
    return {
        chest: round1(h * 0.53),
        waist: round1(h * 0.45),
        hip: round1(h * 0.54),
        shoulder: round1(h * 0.23),
        sleeve: round1(h * 0.36),
        inseam: round1(h * 0.45),
        thigh: round1(h * 0.31),
        dressLength: round1(h * 0.87),
        neck: round1(h * 0.22),
    };
};
exports.estimateBodyMeasurements = estimateBodyMeasurements;
const estimateConfidence = (hasSideImage, qualityScore) => {
    const base = Math.max(0.7, Math.min(0.96, qualityScore + (hasSideImage ? 0.1 : 0)));
    return {
        chest: round1(base),
        waist: round1(base - 0.02),
        hip: round1(base - 0.01),
        shoulder: round1(base - 0.03),
        sleeve: round1(base - 0.02),
        inseam: round1(base - 0.02),
        thigh: round1(base - 0.04),
        dressLength: round1(base - 0.01),
        neck: round1(base - 0.03),
    };
};
exports.estimateConfidence = estimateConfidence;
const calculateDesignMeasurements = (params) => {
    const { bodyMeasurements, garmentCategory, fitType, styleType, easeOverride } = params;
    const keys = garmentBaseKeys[garmentCategory.toLowerCase()] || ['chest', 'waist', 'hip'];
    const styleAddition = styleBonus(styleType);
    const baseEase = typeof easeOverride === 'number' ? easeOverride : fitEase[fitType];
    const designMeasurements = {};
    const appliedEaseRules = {};
    for (const key of keys) {
        const source = bodyMeasurements[key];
        if (typeof source !== 'number')
            continue;
        const ease = round1(baseEase + styleAddition);
        designMeasurements[`${key}Garment`] = round1(source + ease);
        appliedEaseRules[`${key}Ease`] = ease;
    }
    return { designMeasurements, appliedEaseRules };
};
exports.calculateDesignMeasurements = calculateDesignMeasurements;
