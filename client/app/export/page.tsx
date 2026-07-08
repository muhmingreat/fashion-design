'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProgressIndicator } from '@/components/progress-indicator';
import { Download, Link2, Printer, Check, ArrowLeft, MessageSquare, FileCheck } from 'lucide-react';
import Link from 'next/link';

const API_URL = 'http://localhost:5000/api';
const cmToInches = (value: number) => (value / 2.54).toFixed(2);

function ExportPageContent() {
  const searchParams = useSearchParams();
  const projectId = searchParams.get('id');
  const designRequestId = searchParams.get('designId');
  const [projectData, setProjectData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; y: number; rotation: number; delay: number; duration: number; color: string }>>([]);

  useEffect(() => {
    if (!projectId && !designRequestId) return;

    const fetchData = async () => {
      try {
        const res = await fetch(designRequestId ? `${API_URL}/design/${designRequestId}` : `${API_URL}/projects/${projectId}`);
        const data = await res.json();
        if (data.success) {
          setProjectData(data.data);
          generateConfetti();
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [projectId, designRequestId]);

  const generateConfetti = () => {
    const colors = ['#4F46E5', '#A78BFA', '#10B981', '#F59E0B', '#F9FAFB'];
    const newConfetti = Array.from({ length: 25 }).map((_, i) => ({
      id: i, x: Math.random() * 100, y: -20, rotation: Math.random() * 360, delay: Math.random() * 0.4, duration: 0.8 + Math.random() * 0.8, color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setConfetti(newConfetti);
  };

  const handleDownloadPdf = async () => {
    if (!projectId && !designRequestId) return;
    try {
      setDownloading(true);
      const res = await fetch(`${API_URL}/generate-tailor-pack`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(designRequestId ? { designRequestId } : { projectId }),
      });
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const fileSeed = designRequestId || projectId || projectData.name || 'document';
      a.download = `TailorPack_${fileSeed}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to download PDF', err);
      alert('Failed to generate PDF. Check if server is running.');
    } finally {
      setDownloading(false);
    }
  };

  if (!projectId && !designRequestId) return <div className="min-h-screen bg-[#111827] text-white flex items-center justify-center">No result ID provided</div>;
  if (loading) return <div className="min-h-screen bg-[#111827] text-white flex items-center justify-center animate-pulse">Loading Document details...</div>;
  if (!projectData) return <div className="min-h-screen bg-[#111827] text-white flex items-center justify-center">Could not load project</div>;

  const isDesignFlow = Boolean(designRequestId);
  const previewTitle = projectData.classification?.type || projectData.garmentCategory || 'Garment';
  const previewAttributes = projectData.classification?.attributes || [projectData.styleType, projectData.fitType].filter(Boolean);
  const previewImage = projectData.originalImage || projectData.designImageUrl;
  const previewMeasurements = projectData.measurements
    ? projectData.measurements.map((m: any) => {
        const parsedValue = Number.parseFloat(String(m.value));
        return {
          ...m,
          value: Number.isFinite(parsedValue) ? `${cmToInches(parsedValue)} in` : m.value,
        };
      })
    : Object.entries(projectData.finalMeasurements || projectData.designMeasurements || {}).map(([label, value]) => ({
        label,
        value: `${cmToInches(Number(value))} in`,
      }));

  return (
    <main className="min-h-screen bg-[#111827] py-8 px-4 md:px-6 overflow-hidden relative">
      <div className="flex items-center justify-center mb-8"><ProgressIndicator currentStep={4} /></div>

      {confetti.map((particle) => (
        <div key={particle.id} className="fixed pointer-events-none" style={{ left: `${particle.x}%`, top: `${particle.y}%`, width: `${6 + Math.random()}px`, height: `${6 + Math.random()}px`, backgroundColor: particle.color, borderRadius: Math.random() > 0.5 ? '50%' : '0', opacity: 1, animation: `confetti-fall ${particle.duration}s ease-in forwards`, animationDelay: `${particle.delay}s`, zIndex: 100 }} />
      ))}

      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-[#10B981] to-[#059669] mb-4 animation-scale-in">
          <FileCheck className="w-10 h-10 text-white" strokeWidth={1.5} />
        </div>
        <h2 className="h1 text-transparent bg-gradient-to-r from-[#4F46E5] to-[#A78BFA] bg-clip-text mb-2 animate-pulse">Your Tailor Pack is Ready!</h2>
        <p className="body-lg text-[#D1D5DB]">A complete production brief has been generated from your design.</p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* PDF Preview */}
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-sm group">
            <div className="absolute inset-0 bg-white rounded-lg transform -rotate-3 scale-95 opacity-20 transition-transform group-hover:-rotate-6" />
            <div className="relative bg-white rounded-lg p-8 shadow-2xl transform -rotate-0.5 group-hover:rotate-0 group-hover:-translate-y-2 transition-transform duration-500">
              <div className="flex justify-between items-start mb-4 pb-4 border-b border-[#E5E7EB]">
                <div><p className="text-xl font-black text-[#111827]"><span className="text-[#4F46E5]">Stitch</span>Spec</p></div>
                <p className="text-[10px] font-black text-[#4F46E5] tracking-[0.2em] uppercase pt-1">Production Brief</p>
              </div>

              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#111827] leading-tight">{previewTitle}</h3>
                  <p className="text-[11px] text-[#6B7280] font-semibold mt-1 uppercase tracking-wider">{previewAttributes?.join(' · ')}</p>
                </div>
                <img src={`http://localhost:5000${previewImage}`} className="w-12 h-16 rounded shadow-inner object-cover" alt="ref" />
              </div>

              <div className="mb-4 pt-2 border-t border-[#F3F4F6]">
                <table className="w-full text-[10px]">
                  <tbody>
                    {previewMeasurements?.map((row: any) => (
                      <tr key={row.label} className="border-b border-[#F9FAFB] last:border-0">
                        <td className="text-left py-1 text-[#6B7280] font-bold">{row.label}</td>
                        <td className="text-right py-1 font-black text-[#111827]">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mb-4">
                <p className="text-[10px] font-black text-[#9CA3AF] uppercase mb-1">Fabrics</p>
                <p className="text-[11px] font-bold text-[#4F46E5]">{projectData.fabricSuggestions?.join(' · ') || 'Based on selected style and silhouette'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Download Panel */}
        <div className="card rounded-[20px] p-8 h-fit space-y-6">
          <div>
            <h3 className="h3 text-[#F9FAFB] mb-2">{downloading ? 'Rendering PDF...' : 'Download Your Brief'}</h3>
            <p className="body-sm text-[#D1D5DB]">{downloading ? 'Please wait while we mathematically perfectly render your garment spec on the backend.' : 'Ready to share with your tailor or save for production.'}</p>
          </div>

          <button onClick={handleDownloadPdf} disabled={downloading} className={`btn-primary w-full h-14 text-base flex items-center justify-center gap-2 transition-all ${downloading ? 'opacity-50 cursor-not-allowed bg-[#374151]' : ''}`}>
            {downloading ? <div className="w-5 h-5 border-2 border-white border-r-transparent rounded-full animate-spin" /> : <Download className="w-5 h-5" />}
            {downloading ? 'Processing Document...' : 'Download Tailor Pack PDF'}
          </button>
          {isDesignFlow && <p className="text-xs text-[#9CA3AF]">PDF includes measurements from the design-fit calculation flow.</p>}

          <div className="bg-[#374151] rounded-lg p-4 space-y-2 mt-4 border border-[#4B5563]">
            <h4 className="caption text-[#9CA3AF]">WHAT'S INCLUDED</h4>
            <div className="space-y-2">
              {['Detected garment type & category', 'Measurement estimates', 'Fabric recommendations', 'Original reference image'].map((item) => (
                <div key={item} className="flex items-center gap-2 py-1.5 text-sm text-[#D1D5DB] border-b border-[#4B5563] last:border-0">
                  <Check className="w-4 h-4 text-[#10B981]" strokeWidth={2} />{item}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-[#4B5563]">
            <Link href="/upload" className="btn-ghost text-sm flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Start a new design</Link>
            <button className="btn-ghost text-sm flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Send feedback</button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ExportPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111827] text-white flex items-center justify-center animate-pulse">Loading export page...</div>}>
      <ExportPageContent />
    </Suspense>
  );
}
