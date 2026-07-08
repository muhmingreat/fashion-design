'use client';

import { ChangeEvent, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProgressIndicator } from '@/components/progress-indicator';
import { Camera, CheckCircle, FolderOpen, Image as ImageIcon, UploadCloud, UserCircle2 } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

type FitType = 'slim' | 'regular' | 'relaxed' | 'oversized';
type HeightUnit = 'cm' | 'in';

export default function UploadPage() {
  const router = useRouter();
  const frontRef = useRef<HTMLInputElement>(null);
  const sideRef = useRef<HTMLInputElement>(null);
  const designRef = useRef<HTMLInputElement>(null);

  const [frontImage, setFrontImage] = useState<File | null>(null);
  const [sideImage, setSideImage] = useState<File | null>(null);
  const [designImage, setDesignImage] = useState<File | null>(null);
  const [heightValue, setHeightValue] = useState('170');
  const [heightUnit, setHeightUnit] = useState<HeightUnit>('cm');
  const [genderFitProfile, setGenderFitProfile] = useState<'male' | 'female' | 'unisex'>('female');
  const [garmentCategory, setGarmentCategory] = useState('gown');
  const [fitType, setFitType] = useState<FitType>('regular');
  const [styleType, setStyleType] = useState('bridal');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cameraTarget, setCameraTarget] = useState<'front' | 'side' | 'design' | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const canSubmit = useMemo(() => {
    return Boolean(frontImage && designImage && Number(heightValue) > 0);
  }, [designImage, frontImage, heightValue]);

  const onPickFile = (setter: (value: File | null) => void) => (e: ChangeEvent<HTMLInputElement>) => {
    setter(e.target.files?.[0] || null);
  };

  const openCamera = async (target: 'front' | 'side' | 'design') => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setCameraTarget(target);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => null);
        }
      }, 50);
    } catch (error) {
      console.error(error);
      alert('Unable to access camera. You can still upload an existing image from your folder.');
    }
  };

  const closeCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraTarget(null);
  };

  const useCapturedPhoto = () => {
    if (!videoRef.current || !cameraTarget) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `${cameraTarget}-capture-${Date.now()}.jpg`, { type: 'image/jpeg' });
        if (cameraTarget === 'front') setFrontImage(file);
        if (cameraTarget === 'side') setSideImage(file);
        if (cameraTarget === 'design') setDesignImage(file);
        closeCamera();
      },
      'image/jpeg',
      0.92
    );
  };

  const runNewMeasurementFlow = async () => {
    if (!frontImage || !designImage) return;

    setIsSubmitting(true);
    try {
      const numericHeight = Number(heightValue);
      const normalizedHeightCm = heightUnit === 'in'
        ? Number((numericHeight * 2.54).toFixed(2))
        : numericHeight;

      const profileRes = await fetch(`${API_URL}/profiles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          genderFitProfile,
          heightCm: normalizedHeightCm,
          heightUnit: 'cm',
        }),
      });
      const profileData = await profileRes.json();
      if (!profileData.success) throw new Error(profileData.error || 'Failed to create profile');

      const userId = profileData.data._id as string;

      const scanForm = new FormData();
      scanForm.append('userId', userId);
      scanForm.append('frontImage', frontImage);
      if (sideImage) scanForm.append('sideImage', sideImage);
      const scanRes = await fetch(`${API_URL}/body-scan/upload`, { method: 'POST', body: scanForm });
      const scanData = await scanRes.json();
      if (!scanData.success) throw new Error(scanData.error || 'Failed to upload body scan');

      const bodyScanSessionId = scanData.data._id as string;
      const processRes = await fetch(`${API_URL}/body-scan/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bodyScanSessionId }),
      });
      const processData = await processRes.json();
      if (!processData.success) throw new Error(processData.error || 'Failed to process body scan');

      const designForm = new FormData();
      designForm.append('userId', userId);
      designForm.append('bodyScanSessionId', bodyScanSessionId);
      designForm.append('designImage', designImage);
      designForm.append('garmentCategory', garmentCategory);
      designForm.append('fitType', fitType);
      designForm.append('styleType', styleType);
      const measureRes = await fetch(`${API_URL}/design/measure`, { method: 'POST', body: designForm });
      const measureData = await measureRes.json();
      if (!measureData.success) throw new Error(measureData.error || 'Failed to create design measurements');

      router.push(`/results?designId=${measureData.data.designRequestId}`);
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : 'Unable to complete measurement flow');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#111827] flex flex-col">
      <ProgressIndicator currentStep={1} />
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-3xl card rounded-[20px] p-6 md:p-8 space-y-6">
          <div className="text-center">
            <h2 className="h2 text-[#F9FAFB] mb-2">Upload Body + Design</h2>
            <p className="body-sm text-[#D1D5DB]">Add full-body images and a design image so the app can calculate garment measurements.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { label: 'Front Image*', value: frontImage?.name, ref: frontRef },
              { label: 'Side Image', value: sideImage?.name, ref: sideRef },
              { label: 'Design Image*', value: designImage?.name, ref: designRef },
            ].map((item, idx) => (
              <div key={item.label} className="border border-dashed border-[#4B5563] rounded-xl p-4 text-left bg-[#1F2937]">
                <div className="flex items-center gap-2 text-[#A78BFA]">
                  {idx === 2 ? <ImageIcon className="w-4 h-4" /> : <UploadCloud className="w-4 h-4" />}
                  <span className="text-sm font-semibold">{item.label}</span>
                </div>
                <p className="text-xs text-[#9CA3AF] mt-2 truncate">{item.value || 'Click to choose file'}</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={() => item.ref.current?.click()} className="btn-secondary h-9 px-3 text-xs flex items-center gap-1">
                    <FolderOpen className="w-3.5 h-3.5" /> Upload from Folder
                  </button>
                  <button type="button" onClick={() => openCamera(idx === 0 ? 'front' : idx === 1 ? 'side' : 'design')} className="btn-secondary h-9 px-3 text-xs flex items-center gap-1">
                    <Camera className="w-3.5 h-3.5" /> Take Picture
                  </button>
                </div>
              </div>
            ))}
          </div>

          <input ref={frontRef} type="file" className="hidden" accept="image/*" onChange={onPickFile(setFrontImage)} />
          <input ref={sideRef} type="file" className="hidden" accept="image/*" onChange={onPickFile(setSideImage)} />
          <input ref={designRef} type="file" className="hidden" accept="image/*" onChange={onPickFile(setDesignImage)} />

          {cameraTarget && (
            <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
              <div className="w-full max-w-2xl bg-[#111827] border border-[#374151] rounded-2xl p-4 space-y-4">
                <h3 className="h4 text-[#F9FAFB]">Take Picture ({cameraTarget})</h3>
                <video ref={videoRef} className="w-full rounded-xl border border-[#374151] bg-black" playsInline muted />
                <div className="flex gap-2 justify-end">
                  <button type="button" onClick={closeCamera} className="btn-secondary h-10 px-4">Cancel</button>
                  <button type="button" onClick={useCapturedPhoto} className="btn-primary h-10 px-4">Use This Picture</button>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-2">
              <span className="text-sm text-[#D1D5DB]">Height ({heightUnit})*</span>
              <div className="flex gap-2">
                <input value={heightValue} onChange={(e) => setHeightValue(e.target.value)} className="w-full h-11 rounded-lg bg-[#111827] border border-[#374151] px-3 text-white" />
                <select value={heightUnit} onChange={(e) => setHeightUnit(e.target.value as HeightUnit)} className="h-11 rounded-lg bg-[#111827] border border-[#374151] px-3 text-white">
                  <option value="cm">cm</option>
                  <option value="in">in</option>
                </select>
              </div>
            </label>
            <label className="space-y-2">
              <span className="text-sm text-[#D1D5DB]">Gender Fit Profile</span>
              <select value={genderFitProfile} onChange={(e) => setGenderFitProfile(e.target.value as 'male' | 'female' | 'unisex')} className="w-full h-11 rounded-lg bg-[#111827] border border-[#374151] px-3 text-white">
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="unisex">Unisex</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm text-[#D1D5DB]">Garment Category</span>
              <select value={garmentCategory} onChange={(e) => setGarmentCategory(e.target.value)} className="w-full h-11 rounded-lg bg-[#111827] border border-[#374151] px-3 text-white">
                <option value="gown">Gown</option>
                <option value="dress">Dress</option>
                <option value="shirt">Shirt</option>
                <option value="trouser">Trouser</option>
                <option value="jacket">Jacket</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm text-[#D1D5DB]">Fit Type</span>
              <select value={fitType} onChange={(e) => setFitType(e.target.value as FitType)} className="w-full h-11 rounded-lg bg-[#111827] border border-[#374151] px-3 text-white">
                <option value="slim">Slim</option>
                <option value="regular">Regular</option>
                <option value="relaxed">Relaxed</option>
                <option value="oversized">Oversized</option>
              </select>
            </label>
            <label className="space-y-2 md:col-span-2">
              <span className="text-sm text-[#D1D5DB]">Style Type</span>
              <input value={styleType} onChange={(e) => setStyleType(e.target.value)} className="w-full h-11 rounded-lg bg-[#111827] border border-[#374151] px-3 text-white" placeholder="bridal, native, casual, formal..." />
            </label>
          </div>

          <button onClick={runNewMeasurementFlow} disabled={!canSubmit || isSubmitting} className="btn-primary h-12 w-full disabled:opacity-50">
            {isSubmitting ? 'Processing body scan and design...' : 'Calculate Measurements'}
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="card rounded-[12px] p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-[#4F46E5]" /><h5 className="font-semibold text-sm text-[#F9FAFB]">Pose Accuracy</h5></div>
              <p className="body-sm text-[#D1D5DB]">Front and side photos improve measurement confidence.</p>
            </div>
            <div className="card rounded-[12px] p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2"><FolderOpen className="w-5 h-5 text-[#4F46E5]" /><h5 className="font-semibold text-sm text-[#F9FAFB]">Smart Fit Rules</h5></div>
              <p className="body-sm text-[#D1D5DB]">Fit type and style directly influence garment ease values.</p>
            </div>
            <div className="card rounded-[12px] p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2"><UserCircle2 className="w-5 h-5 text-[#4F46E5]" /><h5 className="font-semibold text-sm text-[#F9FAFB]">Human-Centered</h5></div>
              <p className="body-sm text-[#D1D5DB]">Designed for tailoring workflows with manual final adjustment.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
