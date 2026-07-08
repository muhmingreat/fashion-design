import math
import time
from typing import Dict, List, Tuple

import cv2
import numpy as np
import uvicorn
from fastapi import FastAPI, File, UploadFile
from fastapi.responses import StreamingResponse

app = FastAPI(title="StitchSpec AI Microservice")

@app.get("/")
def health_check():
    return {"status": "AI Service Running"}

@app.post("/analyze-garment")
async def analyze_garment(file: UploadFile = File(...)):
    contents = await file.read()
    try:
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        if img is None:
            raise ValueError("invalid image")
    except Exception:
        img = np.full((900, 650, 3), 130, dtype=np.uint8)

    height, width, _ = img.shape

    profile = extract_visual_profile(img)
    measurements = build_measurements(height, width, profile)
    style_profile = build_style_profile(profile, measurements)
    classification = build_classification(profile, style_profile)
    construction_notes = build_construction_notes(style_profile, measurements)
    fabric_suggestions = build_fabric_suggestions(style_profile)

    # Keep a small delay to mimic model inference.
    time.sleep(0.65)

    return {
        "success": True,
        "classification": classification,
        "measurements": measurements,
        "styleProfile": style_profile,
        "constructionNotes": construction_notes,
        "fabricSuggestions": fabric_suggestions,
    }


def extract_visual_profile(img: np.ndarray) -> Dict[str, float]:
    h, w = img.shape[:2]
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)

    brightness = float(np.mean(gray))
    saturation = float(np.mean(hsv[:, :, 1]))
    contrast = float(np.std(gray))

    edges = cv2.Canny(gray, 70, 140)
    edge_density = float(np.count_nonzero(edges)) / float(h * w)

    _, thresh = cv2.threshold(
        cv2.GaussianBlur(gray, (5, 5), 0), 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU
    )
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    largest_area = 0.0
    bbox = (0, 0, w, h)
    for c in contours:
        area = cv2.contourArea(c)
        if area > largest_area:
            largest_area = area
            bbox = cv2.boundingRect(c)

    _, _, contour_w, contour_h = bbox
    subject_ratio = contour_w / max(contour_h, 1)
    fill_ratio = largest_area / max(float(h * w), 1.0)

    dominant_hue = float(np.mean(hsv[:, :, 0]))

    return {
        "width": float(w),
        "height": float(h),
        "brightness": brightness,
        "saturation": saturation,
        "contrast": contrast,
        "edge_density": edge_density,
        "subject_ratio": subject_ratio,
        "fill_ratio": fill_ratio,
        "dominant_hue": dominant_hue,
    }


def build_measurements(h: int, w: int, profile: Dict[str, float]) -> List[Dict[str, str]]:
    aspect = w / max(h, 1)
    shoulder_factor = 0.94 + (profile["edge_density"] * 1.5)
    waist_factor = 0.82 + (profile["fill_ratio"] * 0.85)
    hip_factor = 1.02 + (profile["subject_ratio"] * 0.3)
    length_factor = 0.74 + min(profile["fill_ratio"], 0.35)

    chest = int(86 + (aspect * 26) * shoulder_factor)
    waist = int(70 + (aspect * 20) * waist_factor)
    hip = int(92 + (aspect * 23) * hip_factor)
    length = int(74 + (h / max(w, 1)) * 18 * length_factor)

    return [
        {"label": "Chest/Bust", "value": f"{chest}-{chest + 4} cm", "confidence": confidence_from_spread(profile, 0.28)},
        {"label": "Waist", "value": f"{waist}-{waist + 3} cm", "confidence": confidence_from_spread(profile, 0.32)},
        {"label": "Hip", "value": f"{hip}-{hip + 4} cm", "confidence": confidence_from_spread(profile, 0.25)},
        {"label": "Garment Length", "value": f"{length}-{length + 4} cm", "confidence": confidence_from_spread(profile, 0.35)},
    ]


def confidence_from_spread(profile: Dict[str, float], noise_floor: float) -> str:
    signal = profile["contrast"] / 128.0 + profile["edge_density"] * 2.0
    if signal > 0.9 + noise_floor:
        return "High"
    if signal > 0.55 + noise_floor:
        return "Medium"
    return "Low"


def build_style_profile(profile: Dict[str, float], measurements: List[Dict[str, str]]) -> Dict[str, object]:
    hue = profile["dominant_hue"]
    brightness = profile["brightness"]
    saturation = profile["saturation"]
    ratio = profile["subject_ratio"]

    if hue < 18 or hue > 165:
        palette = "Crimson / Warm"
    elif hue < 45:
        palette = "Amber / Earth"
    elif hue < 90:
        palette = "Emerald / Fresh"
    elif hue < 130:
        palette = "Azure / Cool"
    else:
        palette = "Violet / Rich"

    style_tags = []
    style_tags.append("Bold" if saturation > 95 else "Minimal")
    style_tags.append("Structured" if profile["edge_density"] > 0.065 else "Flowy")
    style_tags.append("Evening" if brightness < 105 else "Daywear")
    style_tags.append("Tailored" if ratio < 0.78 else "Relaxed")

    body_type = "Neutral"
    if ratio < 0.65:
        body_type = "Female"
    elif ratio > 0.86:
        body_type = "Male"

    return {
        "palette": palette,
        "styleTags": style_tags,
        "bodyProfile": {
            "bodyType": body_type,
            "shoulder": round(1.18 + profile["edge_density"] * 3.2, 2),
            "waist": round(0.86 + profile["fill_ratio"] * 1.1, 2),
            "hip": round(1.04 + profile["subject_ratio"] * 0.42, 2),
            "torsoHeight": round(1.42 + (profile["height"] / max(profile["width"], 1.0)) * 0.14, 2),
        },
        "fitNotes": f"Derived from contour ratio {ratio:.2f} and visual density {profile['edge_density']:.3f}",
        "measurementBasis": measurements[0]["value"],
    }


def build_classification(profile: Dict[str, float], style_profile: Dict[str, object]) -> Dict[str, object]:
    ratio = profile["subject_ratio"]
    saturation = profile["saturation"]
    structure = profile["edge_density"]

    if ratio < 0.68:
        garment_type = "Fitted Evening Dress"
        silhouette = "Hourglass Tailored"
    elif ratio < 0.85:
        garment_type = "Smart Casual Set"
        silhouette = "Semi-Structured"
    else:
        garment_type = "Relaxed Streetwear Set"
        silhouette = "Boxy Relaxed"

    neckline = "Structured"
    if saturation > 120:
        neckline = "Statement Neckline"
    elif structure < 0.05:
        neckline = "Soft Neckline"

    confidence_score = min(0.99, 0.62 + (structure * 2.1) + (profile["contrast"] / 320.0))

    return {
        "type": garment_type,
        "silhouette": silhouette,
        "neckline": neckline,
        "attributes": style_profile["styleTags"],
        "confidenceScore": round(confidence_score, 2),
        "styleProfile": style_profile,
    }


def build_construction_notes(style_profile: Dict[str, object], measurements: List[Dict[str, str]]) -> List[str]:
    body_profile = style_profile["bodyProfile"]
    return [
        f"Balance shoulder {body_profile['shoulder']} and waist {body_profile['waist']} shaping in first mockup.",
        f"Use {measurements[0]['value']} chest range as pattern anchor before grading.",
        f"Primary fit direction: {', '.join(style_profile['styleTags'][:2])}.",
    ]


def build_fabric_suggestions(style_profile: Dict[str, object]) -> List[str]:
    tags = set(style_profile["styleTags"])
    if "Flowy" in tags:
        return ["Chiffon", "Viscose", "Soft Satin"]
    if "Bold" in tags:
        return ["Structured Crepe", "Neoprene Blend", "Heavy Twill"]
    return ["Jersey", "Crepe", "Cotton Sateen"]


@app.post("/generate-human-preview")
async def generate_human_preview(
    file: UploadFile = File(...),
    gender: str = "female",
):
    contents = await file.read()
    nparr = np.frombuffer(contents, np.uint8)
    garment_img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    if garment_img is None:
        garment_img = np.full((960, 640, 3), 160, dtype=np.uint8)

    avatar = render_human_tryon_mock(garment_img, gender.lower())
    success, encoded = cv2.imencode(".png", avatar)
    if not success:
        fallback = np.full((960, 640, 3), 120, dtype=np.uint8)
        success, encoded = cv2.imencode(".png", fallback)

    return StreamingResponse(
        iter([encoded.tobytes()]),
        media_type="image/png",
    )


def render_human_tryon_mock(garment_img: np.ndarray, gender: str) -> np.ndarray:
    canvas_h, canvas_w = 980, 700
    canvas = np.full((canvas_h, canvas_w, 3), (28, 35, 54), dtype=np.uint8)

    # Background gradient for a studio-like render.
    for i in range(canvas_h):
        shade = int(25 + (i / canvas_h) * 45)
        canvas[i, :, :] = (shade, shade + 6, shade + 16)

    center_x = canvas_w // 2
    skin = (176, 202, 238) if gender == "male" else (165, 196, 244)
    hair = (34, 38, 52)

    # Head + hair + neck
    cv2.circle(canvas, (center_x, 170), 74, skin, -1)
    cv2.ellipse(canvas, (center_x, 128), (80, 55), 0, 180, 360, hair, -1)
    cv2.rectangle(canvas, (center_x - 32, 220), (center_x + 32, 278), skin, -1)

    # Shoulders and arms
    shoulder_y = 315
    arm_y2 = 670
    arm_offset = 180 if gender == "male" else 165
    cv2.line(canvas, (center_x - arm_offset, shoulder_y), (center_x - arm_offset - 22, arm_y2), skin, 42)
    cv2.line(canvas, (center_x + arm_offset, shoulder_y), (center_x + arm_offset + 22, arm_y2), skin, 42)
    cv2.circle(canvas, (center_x - arm_offset - 22, arm_y2 + 24), 27, skin, -1)
    cv2.circle(canvas, (center_x + arm_offset + 22, arm_y2 + 24), 27, skin, -1)

    # Legs base silhouette
    hip_y = 680
    leg_w = 72 if gender == "male" else 64
    cv2.rectangle(canvas, (center_x - 104, hip_y), (center_x - 104 + leg_w, 930), (57, 63, 81), -1)
    cv2.rectangle(canvas, (center_x + 34, hip_y), (center_x + 34 + leg_w, 930), (57, 63, 81), -1)
    cv2.ellipse(canvas, (center_x - 72, 930), (60, 22), 0, 0, 360, (25, 26, 35), -1)
    cv2.ellipse(canvas, (center_x + 108, 930), (60, 22), 0, 0, 360, (25, 26, 35), -1)

    # Torso polygon where uploaded garment texture will be mapped.
    torso_top = 285
    torso_bottom = 740
    half_shoulder = 180 if gender == "male" else 165
    half_waist = 126 if gender == "male" else 102
    half_hip = 148 if gender == "male" else 154
    torso_pts = np.array(
        [
            [center_x - half_shoulder, torso_top],
            [center_x + half_shoulder, torso_top],
            [center_x + half_waist, int((torso_top + torso_bottom) * 0.58)],
            [center_x + half_hip, torso_bottom],
            [center_x - half_hip, torso_bottom],
            [center_x - half_waist, int((torso_top + torso_bottom) * 0.58)],
        ],
        np.int32,
    )

    garment = cv2.resize(garment_img, (canvas_w, canvas_h))
    garment_blur = cv2.GaussianBlur(garment, (0, 0), 1.2)
    mask = np.zeros((canvas_h, canvas_w), dtype=np.uint8)
    cv2.fillPoly(mask, [torso_pts], 255)

    # Blend uploaded image as worn garment.
    alpha = 0.94
    fg = cv2.bitwise_and(garment_blur, garment_blur, mask=mask)
    bg = cv2.bitwise_and(canvas, canvas, mask=cv2.bitwise_not(mask))
    combined = cv2.add(bg, fg)
    canvas = cv2.addWeighted(combined, alpha, canvas, 1 - alpha, 0)

    # Outline and folds for more realistic clothing feel.
    cv2.polylines(canvas, [torso_pts], True, (210, 214, 232), 2, cv2.LINE_AA)
    cv2.line(canvas, (center_x, torso_top + 12), (center_x, torso_bottom - 12), (90, 95, 125), 2, cv2.LINE_AA)
    cv2.line(canvas, (center_x - 60, 360), (center_x - 28, 700), (70, 74, 98), 1, cv2.LINE_AA)
    cv2.line(canvas, (center_x + 60, 360), (center_x + 28, 700), (70, 74, 98), 1, cv2.LINE_AA)

    return canvas


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=True)
