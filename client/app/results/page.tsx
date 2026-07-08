'use client';

import { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ProgressIndicator } from '@/components/progress-indicator';
import { ArrowLeft, Download, RefreshCw, User, Sliders, Upload, Layers, Info, Scissors, Ruler, ChevronRight, ArrowRight, ZoomIn, ZoomOut, ChevronDown } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';
const WebGLMannequin = dynamic(
  () => import('@/components/webgl-mannequin').then((mod) => mod.WebGLMannequin),
  { ssr: false }
);
const cmToInches = (value: number) => (value / 2.54).toFixed(2);

const getConfidenceColor = (confidence: 'High' | 'Medium' | 'Low' | string) => {
  switch (confidence) {
    case 'High': return { bg: '#D1FAE5', text: '#065F46', bar: '#10B981', width: '85%' };
    case 'Medium': return { bg: '#FEF3C7', text: '#92400E', bar: '#F59E0B', width: '55%' };
    case 'Low': return { bg: '#FEE2E2', text: '#991B1B', bar: '#EF4444', width: '30%' };
    default: return { bg: '#374151', text: '#9CA3AF', bar: '#4B5563', width: '0%' };
  }
};

function ResultsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const projectId = searchParams.get('id');
  const designRequestId = searchParams.get('designId');

  const [projectData, setProjectData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedBody, setSelectedBody] = useState<'Female' | 'Male' | 'Neutral'>('Female');
  const [previewRotation, setPreviewRotation] = useState(0);
  const [previewScale, setPreviewScale] = useState(1);
  const [generatingHumanPreview, setGeneratingHumanPreview] = useState(false);

  useEffect(() => {
    if (!projectId && !designRequestId) return;

    const loadData = async () => {
      try {
        setLoading(true);
        if (designRequestId) {
          const res = await fetch(`${API_URL}/design/${designRequestId}`);
          const data = await res.json();
          if (data.success) {
            setProjectData(data.data);
          } else {
            console.error('Failed to fetch design request');
          }
          return;
        }

        const res = await fetch(`${API_URL}/analyze-design`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ projectId }),
        });
        const data = await res.json();
        if (data.success) setProjectData(data.data);
        else console.error('Failed to analyze');
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [projectId, designRequestId]);

  useEffect(() => {
    const suggestedBody = projectData?.classification?.styleProfile?.bodyProfile?.bodyType;
    if (suggestedBody && ['Female', 'Male', 'Neutral'].includes(suggestedBody)) {
      setSelectedBody(suggestedBody as 'Female' | 'Male' | 'Neutral');
    }
  }, [projectData]);

  if (!projectId && !designRequestId) {
    return <div className="min-h-screen bg-[#111827] text-white flex items-center justify-center">No result ID provided.</div>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111827] text-white flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#4F46E5] border-t-transparent rounded-full animate-spin" />
        <h2 className="text-xl font-bold">AI is analysing your garment</h2>
        <p className="text-[#9CA3AF]">Extracting measurements and silhouettes...</p>
      </div>
    );
  }

  if (!projectData) {
    return <div className="min-h-screen bg-[#111827] text-white flex items-center justify-center">Failed to load project data.</div>;
  }

  const isNewMeasurementFlow = Boolean(designRequestId);
  const classification = projectData?.classification || {
    type: projectData?.garmentCategory || 'Garment',
    silhouette: projectData?.styleType || 'Style-based fit',
    neckline: projectData?.fitType || 'Auto',
    attributes: ['Body-scan', 'Ease-rules'],
    confidenceScore: 0.9,
  };
  const measurements = isNewMeasurementFlow
    ? Object.entries(projectData?.finalMeasurements || projectData?.designMeasurements || {}).map(([label, value]) => ({
        label,
        value: `${cmToInches(Number(value))} in`,
        confidence: 'High',
      }))
    : projectData?.measurements?.map((m: any) => {
        const parsedValue = Number.parseFloat(String(m.value));
        return {
          ...m,
          value: Number.isFinite(parsedValue) ? `${cmToInches(parsedValue)} in` : m.value,
        };
      });
  const constructionNotes = projectData?.constructionNotes || ['Review generated measurements before production.'];
  const fabricSuggestions = projectData?.fabricSuggestions || ['Select based on target silhouette and drape'];
  const originalImage = projectData?.originalImage || projectData?.designImageUrl;
  const styleProfile = classification?.styleProfile;
  const previewGender = selectedBody === 'Male' ? 'male' : 'female';

  const generateHumanPreview = async () => {
    try {
      setGeneratingHumanPreview(true);
      const res = await fetch(`${API_URL}/generate-human-preview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(designRequestId ? { designRequestId, gender: previewGender } : { projectId, gender: previewGender }),
      });
      const data = await res.json();
      if (data.success) {
        setProjectData(data.data);
      } else {
        alert(data.error || 'Failed to generate human preview');
      }
    } catch (error) {
      console.error(error);
      alert('Unable to generate human preview right now.');
    } finally {
      setGeneratingHumanPreview(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#111827]">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 h-16 bg-[rgba(17,24,39,0.92)] backdrop-blur-md border-b border-[#4B5563] flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Link href="/upload" className="p-2 hover:bg-[#374151] rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-[#D1D5DB]" />
          </Link>
          <span className="h4 text-[#F9FAFB] hidden sm:block">Results</span>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <ProgressIndicator currentStep={3} />
        </div>
        <Link href={designRequestId ? `/export?designId=${designRequestId}` : `/export?id=${projectId || ''}`} className="btn-primary h-11 px-4 flex items-center gap-2 text-sm relative">
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Export To PDF</span>
          <div className="absolute -top-2 -right-2 bg-[#10B981] text-white text-[10px] font-semibold px-2 py-1 rounded-full">Ready</div>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 min-h-[calc(100vh-64px)]">
        {/* Sidebar - Desktop */}
        <div className="hidden lg:flex flex-col bg-[#1F2937] border-r border-[#4B5563] p-4 gap-6 overflow-y-auto">
          <div className="space-y-3">
            <h5 className="caption text-[#9CA3AF]">YOUR DESIGN</h5>
            <div className="relative">
              <div 
                className="w-full aspect-[3/4] rounded-[12px] bg-gradient-to-b from-[#4F46E5] to-[#A78BFA] opacity-80 bg-cover bg-center"
                style={{ backgroundImage: `url(http://localhost:5000${originalImage || ''})` }} 
              />
              <div className="absolute bottom-2 left-2 bg-[rgba(17,24,39,0.85)] text-[#A78BFA] text-[11px] px-2 py-1 rounded-full font-semibold">✦ AI Analysed</div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {classification?.attributes?.map((attr: string) => (
                <span key={attr} className="px-3 py-1 bg-[#EEF2FF] text-[#4F46E5] text-xs font-semibold rounded-full">#{attr}</span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="text-[#4F46E5]">👔</div>
              <h4 className="font-semibold text-sm text-[#F9FAFB]">{classification?.type || 'Garment'}</h4>
              <span className="text-[11px] px-2 py-1 bg-[#D1FAE5] text-[#065F46] rounded-full font-semibold">{(classification?.confidenceScore || 0.94) * 100}%</span>
            </div>
            <p className="text-xs text-[#9CA3AF]">{classification?.silhouette} · {classification?.neckline}</p>
          </div>

          <div className="space-y-1">
            <h5 className="caption text-[#9CA3AF]">QUICK ACTIONS</h5>
            {[
              { icon: RefreshCw, label: 'Rotate Avatar' },
              { icon: User, label: 'Switch Body Type' },
              { icon: Sliders, label: 'Adjust Measurements' },
              { icon: Upload, label: 'Replace Image', action: () => router.push('/upload') },
            ].map(({ icon: Icon, label, action }, i) => (
              <button key={i} onClick={action} className="w-full flex items-center gap-3 px-3 py-2 bg-transparent hover:bg-[#374151] rounded-lg transition-colors">
                <Icon className="w-4 h-4 text-[#A78BFA]" strokeWidth={1.5} />
                <span className="text-sm text-[#D1D5DB]">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Center - Avatar & Measurements */}
        <div className="lg:col-span-1 flex flex-col gap-4 p-4 overflow-y-auto w-full max-w-full">
          <div className="card rounded-[20px] p-6 min-h-[400px] flex flex-col items-center justify-center relative bg-[#1F2937] space-y-4">
            <div className="absolute inset-0 -z-10" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #4B5563 0px, #4B5563 1px, transparent 1px, transparent 24px), repeating-linear-gradient(90deg, #4B5563 0px, #4B5563 1px, transparent 1px, transparent 24px)', backgroundSize: '24px 24px', opacity: 0.2 }} />
            <div className="w-full h-[300px] rounded-xl overflow-hidden border border-[#374151]">
              <WebGLMannequin
                bodyType={selectedBody}
                rotationY={(previewRotation * Math.PI) / 180}
                scale={previewScale}
                textureUrl={originalImage ? `http://localhost:5000${originalImage}` : undefined}
                bodyProfile={styleProfile?.bodyProfile}
              />
            </div>
            <div className="absolute top-4 left-4 bg-[rgba(55,65,81,0.9)] px-3 py-1.5 rounded-full flex items-center gap-1.5"><Layers className="w-3 h-3 text-[#A78BFA]" /><span className="text-[11px] text-[#D1D5DB]">3D Preview</span></div>
            <div className="absolute bottom-0 left-0 right-0 bg-[rgba(17,24,39,0.88)] backdrop-blur px-4 py-3 flex items-center gap-2 justify-between flex-wrap">
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setPreviewRotation((prev) => (prev + 45) % 360);
                    setPreviewScale(1);
                  }}
                  className="w-10 h-10 bg-[#374151] rounded-lg hover:bg-[#4B5563] flex items-center justify-center"
                >
                  <RefreshCw className="w-5 h-5 text-[#D1D5DB]" strokeWidth={1.5} />
                </button>
                <button
                  onClick={() => setPreviewScale((prev) => Math.min(1.6, Number((prev + 0.1).toFixed(2))))}
                  className="w-10 h-10 bg-[#374151] rounded-lg hover:bg-[#4B5563] flex items-center justify-center"
                >
                  <ZoomIn className="w-5 h-5 text-[#D1D5DB]" strokeWidth={1.5} />
                </button>
                <button
                  onClick={() => setPreviewScale((prev) => Math.max(0.8, Number((prev - 0.1).toFixed(2))))}
                  className="w-10 h-10 bg-[#374151] rounded-lg hover:bg-[#4B5563] flex items-center justify-center"
                >
                  <ZoomOut className="w-5 h-5 text-[#D1D5DB]" strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex items-center gap-1 bg-[#374151] rounded-full p-1 border border-[#4B5563]">
                {['Female', 'Male', 'Neutral'].map((type) => (
                  <button key={type} onClick={() => setSelectedBody(type as any)} className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${selectedBody === type ? 'bg-[#4F46E5] text-white' : 'bg-transparent text-[#9CA3AF]'}`}>{type}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="card rounded-[16px] p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h4 className="h4 text-[#F9FAFB]">AI Real Human Preview</h4>
              <button
                onClick={generateHumanPreview}
                disabled={generatingHumanPreview}
                className="btn-primary h-10 px-4 text-sm disabled:opacity-50"
              >
                {generatingHumanPreview ? 'Generating...' : `Generate ${previewGender === 'male' ? 'Male' : 'Female'} Preview`}
              </button>
            </div>
            {projectData?.humanPreviewImage ? (
              <img
                src={`http://localhost:5000${projectData.humanPreviewImage}`}
                alt="AI generated human preview"
                className="w-full rounded-xl border border-[#374151] object-cover"
              />
            ) : (
              <p className="text-sm text-[#9CA3AF]">Click generate to render a realistic human wearing your uploaded design.</p>
            )}
          </div>

          <div className="card rounded-[16px] p-6 space-y-4">
            <h4 className="h4 text-[#F9FAFB]">Estimated Measurements</h4>
            <div className="space-y-4">
              {measurements?.map((m: any, i: number) => {
                const colors = getConfidenceColor(m.confidence);
                return (
                  <div key={i} className="space-y-1.5 pb-3 border-b border-[#374151] last:border-0 last:pb-0">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-[#D1D5DB] flex-1">{m.label}</span>
                      <span className="text-lg font-bold text-[#F9FAFB]">{m.value}</span>
                      <div style={{ backgroundColor: colors.bg }} className="px-2 py-1 rounded-full"><span style={{ color: colors.text }} className="text-[10px] uppercase font-bold tracking-wider">{m.confidence}</span></div>
                    </div>
                    <div className="w-full h-1.5 bg-[#374151] rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ backgroundColor: colors.bar, width: colors.width }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="bg-[#EEF2FF] border-l-4 border-[#4F46E5] rounded-lg px-4 py-3 mt-4 flex gap-3"><Info className="w-4 h-4 text-[#4F46E5] flex-shrink-0 mt-0.5" /><p className="text-sm text-[#4F46E5] opacity-90">Measurements are AI-estimated ranges based on geometric modeling.</p></div>
          </div>
        </div>

        {/* Right - Suggestions & Notes */}
        <div className="lg:col-span-1 flex flex-col gap-4 p-4 overflow-y-auto">
          <div className="card rounded-[16px] p-5 space-y-3">
            <h4 className="h4 text-[#F9FAFB]">Construction Notes</h4>
            {constructionNotes?.map((note: string, i: number) => (
              <div key={i} className="flex gap-3 py-2 border-b border-[#374151] last:border-0 items-start">
                <Scissors className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <p className="text-sm text-[#D1D5DB]">{note}</p>
              </div>
            ))}
          </div>

          <div className="card rounded-[16px] p-5 space-y-3">
            <h4 className="h4 text-[#F9FAFB]">Fabric Suggestions</h4>
            <div className="flex gap-2 flex-wrap">
              {fabricSuggestions?.map((fabric: string) => (
                <span key={fabric} className="px-3 py-1.5 bg-[#374151] text-[#D1D5DB] text-sm border border-[#4B5563] rounded-full">{fabric}</span>
              ))}
            </div>
            <p className="text-xs text-[#9CA3AF] mt-2">Palette: {styleProfile?.palette || 'Balanced'} · Fit: {styleProfile?.fitNotes || 'Auto detected from image'}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111827] text-white flex items-center justify-center animate-pulse">Loading results...</div>}>
      <ResultsPageContent />
    </Suspense>
  );
}
