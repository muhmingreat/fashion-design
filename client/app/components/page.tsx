'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Download, Loader2, Check, AlertCircle, AlertTriangle, Info, UploadCloud, CheckCircle, Image, Zap } from 'lucide-react';

export default function ComponentLibraryPage() {
  return (
    <main className="w-full bg-[#111827] min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 py-12 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <p className="caption text-[#A78BFA] mb-2">StitchSpec</p>
            <h1 className="display text-[#F9FAFB] mb-4">UI Component Library</h1>
            <p className="body-lg text-[#9CA3AF]">
              Design system reference — all components, all states.
            </p>
            <div className="w-full h-px bg-[#374151] mt-8" />
          </div>

          {/* BUTTONS SECTION */}
          <section className="card rounded-[16px] p-6 md:p-8 mb-8">
            <h5 className="caption text-[#9CA3AF] mb-6">BUTTONS</h5>

            <div className="space-y-8">
              {/* Primary Button States */}
              <div>
                <h6 className="text-xs font-semibold text-[#D1D5DB] mb-4">Primary Button States</h6>
                <div className="flex flex-wrap gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <button className="btn-primary h-12 px-6">Default</button>
                    <span className="text-xs text-[#9CA3AF]">Primary Default</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <button className="h-12 px-6 rounded-[10px] font-semibold text-[15px] transition-all duration-200 cursor-pointer" style={{backgroundColor: '#6366F1', color: '#F9FAFB', boxShadow: '0 6px 24px rgba(79, 70, 229, 0.5)'}}>Hover</button>
                    <span className="text-xs text-[#9CA3AF]">Primary Hover</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <button className="h-12 px-6 rounded-[10px] font-semibold text-[15px] transition-all duration-200 cursor-pointer flex items-center gap-2" style={{backgroundColor: '#4F46E5', color: '#F9FAFB'}}>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </button>
                    <span className="text-xs text-[#9CA3AF]">Primary Loading</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <button className="h-12 px-6 rounded-[10px] font-semibold text-[15px] cursor-not-allowed opacity-50" style={{backgroundColor: '#374151', color: '#6B7280'}}>Disabled</button>
                    <span className="text-xs text-[#9CA3AF]">Primary Disabled</span>
                  </div>
                </div>
              </div>

              {/* Secondary Buttons */}
              <div>
                <h6 className="text-xs font-semibold text-[#D1D5DB] mb-4">Secondary Button States</h6>
                <div className="flex flex-wrap gap-4">
                  <button className="btn-secondary h-12 px-6">Secondary</button>
                  <button className="h-12 px-6 rounded-[10px] font-semibold text-[15px] bg-[#1F2937] border-1.5 border-[#4B5563] text-[#F9FAFB] hover:bg-[#1F2937]">Hover</button>
                  <button className="h-12 px-6 rounded-[10px] font-semibold text-[15px] opacity-40 cursor-not-allowed" style={{border: '1.5px solid #374151', color: '#F9FAFB'}}>Disabled</button>
                </div>
              </div>

              {/* Other Variants */}
              <div>
                <h6 className="text-xs font-semibold text-[#D1D5DB] mb-4">Other Variants</h6>
                <div className="flex flex-wrap gap-4">
                  <button className="btn-ghost">Ghost Button</button>
                  <button className="h-12 px-6 rounded-[10px] font-semibold text-[15px] text-white cursor-pointer" style={{backgroundColor: '#EF4444'}}>Danger</button>
                  <button className="w-10 h-10 bg-[#374151] rounded-lg flex items-center justify-center hover:bg-[#4B5563] transition-colors">
                    <Download className="w-5 h-5 text-[#D1D5DB]" />
                  </button>
                  <button className="btn-small">Small CTA</button>
                </div>
              </div>
            </div>
          </section>

          {/* FORM INPUTS SECTION */}
          <section className="card rounded-[16px] p-6 md:p-8 mb-8">
            <h5 className="caption text-[#9CA3AF] mb-6">FORM INPUTS</h5>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Default Input */}
              <div>
                <label className="body-sm font-medium text-[#D1D5DB] mb-2 block">Design Name</label>
                <input
                  type="text"
                  placeholder="Enter design name..."
                  className="w-full bg-[#1F2937] border-1.5 border-[#374151] rounded-[12px] h-12 px-4 text-[15px] text-[#F9FAFB] placeholder-[#6B7280] focus:border-[#4F46E5] focus:outline-none focus:ring-4 focus:ring-[rgba(79,70,229,0.2)] transition-all"
                />
              </div>

              {/* Focused Input */}
              <div>
                <label className="body-sm font-medium text-[#D1D5DB] mb-2 block">Focused Input</label>
                <input
                  type="text"
                  placeholder="This is focused..."
                  autoFocus
                  className="w-full bg-[#1F2937] border-1.5 border-[#4F46E5] rounded-[12px] h-12 px-4 text-[15px] text-[#F9FAFB] placeholder-[#6B7280] ring-4 ring-[rgba(79,70,229,0.2)] outline-none"
                />
              </div>

              {/* Error Input */}
              <div>
                <label className="body-sm font-medium text-[#D1D5DB] mb-2 block">Error Input</label>
                <input
                  type="text"
                  placeholder="Error state..."
                  className="w-full bg-[#1F2937] border-1.5 border-[#EF4444] rounded-[12px] h-12 px-4 text-[15px] text-[#F9FAFB] placeholder-[#6B7280] ring-4 ring-[rgba(239,68,68,0.15)] outline-none"
                />
                <div className="flex items-center gap-2 mt-2 text-sm text-[#EF4444]">
                  <AlertCircle className="w-4 h-4" />
                  This field is required
                </div>
              </div>

              {/* Disabled Input */}
              <div>
                <label className="body-sm font-medium text-[#D1D5DB] mb-2 block">Disabled Input</label>
                <input
                  type="text"
                  placeholder="Disabled..."
                  disabled
                  className="w-full bg-[#1F2937] opacity-50 border-1.5 border-[#374151] rounded-[12px] h-12 px-4 text-[15px] text-[#6B7280] placeholder-[#6B7280] cursor-not-allowed"
                />
              </div>
            </div>

            {/* Upload Input */}
            <div className="mt-8">
              <label className="body-sm font-medium text-[#D1D5DB] mb-2 block">File Upload</label>
              <div className="w-full bg-[#1F2937] border-1.5 border-dashed border-[#4B5563] rounded-[12px] h-20 flex items-center justify-center gap-3 cursor-pointer hover:border-[#374151] transition-colors">
                <UploadCloud className="w-5 h-5 text-[#4F46E5]" />
                <span className="text-sm text-[#9CA3AF]">Drop image or browse</span>
              </div>
            </div>
          </section>

          {/* CONFIDENCE INDICATORS */}
          <section className="card rounded-[16px] p-6 md:p-8 mb-8">
            <h5 className="caption text-[#9CA3AF] mb-6">CONFIDENCE INDICATORS</h5>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* High */}
              <div className="space-y-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-[#D1FAE5] text-[#065F46] text-xs font-semibold rounded-full mb-4">
                    High
                  </span>
                  <div className="w-full h-1 bg-[#374151] rounded-full overflow-hidden">
                    <div className="w-[85%] h-full bg-[#10B981] rounded-full" />
                  </div>
                </div>
                <div className="space-y-2 py-3 border-b border-[#374151]">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#D1D5DB]">Chest</span>
                    <span className="text-sm font-bold text-[#F9FAFB]">86–90 cm</span>
                  </div>
                </div>
              </div>

              {/* Medium */}
              <div className="space-y-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-[#FEF3C7] text-[#92400E] text-xs font-semibold rounded-full mb-4">
                    Medium
                  </span>
                  <div className="w-full h-1 bg-[#374151] rounded-full overflow-hidden">
                    <div className="w-[55%] h-full bg-[#F59E0B] rounded-full" />
                  </div>
                </div>
                <div className="space-y-2 py-3 border-b border-[#374151]">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#D1D5DB]">Waist</span>
                    <span className="text-sm font-bold text-[#F9FAFB]">68–72 cm</span>
                  </div>
                </div>
              </div>

              {/* Low */}
              <div className="space-y-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-[#FEE2E2] text-[#991B1B] text-xs font-semibold rounded-full mb-4">
                    Low
                  </span>
                  <div className="w-full h-1 bg-[#374151] rounded-full overflow-hidden">
                    <div className="w-[30%] h-full bg-[#EF4444] rounded-full" />
                  </div>
                </div>
                <div className="space-y-2 py-3 border-b border-[#374151]">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#D1D5DB]">Sleeve</span>
                    <span className="text-sm font-bold text-[#F9FAFB]">54–58 cm</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BADGES & TAGS */}
          <section className="card rounded-[16px] p-6 md:p-8 mb-8">
            <h5 className="caption text-[#9CA3AF] mb-6">BADGES & TAGS</h5>

            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-[#EEF2FF] text-[#4F46E5] text-sm font-semibold rounded-full">#Dress</span>
              <span className="px-3 py-1 bg-[#D1FAE5] text-[#065F46] text-xs font-semibold rounded-full">High</span>
              <span className="px-3 py-1 bg-[#FEF3C7] text-[#92400E] text-xs font-semibold rounded-full">Medium</span>
              <span className="px-3 py-1 bg-[#FEE2E2] text-[#991B1B] text-xs font-semibold rounded-full">Low</span>
              <span className="px-3 py-1 bg-gradient-to-r from-[#4F46E5] to-[#A78BFA] text-white text-xs font-semibold rounded-full">✦ AI Generated</span>
              <div className="flex items-center gap-1 px-3 py-1 bg-[#D1FAE5] text-[#065F46] rounded-full">
                <Check className="w-4 h-4" />
                <span className="text-xs font-semibold">Ready</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1F2937] border border-[#374151] text-[#A78BFA] rounded-full">
                <div className="w-1.5 h-1.5 bg-[#4F46E5] rounded-full animate-pulse" />
                <span className="text-xs font-semibold uppercase">Scanning...</span>
              </div>
            </div>
          </section>

          {/* ALERTS & CALLOUTS */}
          <section className="card rounded-[16px] p-6 md:p-8 mb-8">
            <h5 className="caption text-[#9CA3AF] mb-6">ALERTS & CALLOUTS</h5>

            <div className="space-y-4">
              {/* Info */}
              <div className="border-l-4 border-[#4F46E5] bg-[#EEF2FF] rounded-lg px-4 py-3 flex gap-3">
                <Info className="w-4 h-4 text-[#4F46E5] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#4F46E5]">
                  AI-estimated ranges. Confirm with actual body measurements before cutting fabric.
                </p>
              </div>

              {/* Warning */}
              <div className="border-l-4 border-[#F59E0B] bg-[#FEF3C7] rounded-lg px-4 py-3 flex gap-3">
                <AlertTriangle className="w-4 h-4 text-[#92400E] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#92400E]">
                  Garment length estimated from proportions only — verify manually.
                </p>
              </div>

              {/* Success */}
              <div className="border-l-4 border-[#10B981] bg-[#D1FAE5] rounded-lg px-4 py-3 flex gap-3">
                <Check className="w-4 h-4 text-[#065F46] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#065F46]">
                  Tailor Pack generated successfully. Ready to download.
                </p>
              </div>
            </div>
          </section>

          {/* TYPOGRAPHY SCALE */}
          <section className="card rounded-[16px] p-6 md:p-8">
            <h5 className="caption text-[#9CA3AF] mb-6">TYPOGRAPHY SCALE</h5>

            <div className="space-y-6">
              <div className="space-y-2 pb-6 border-b border-[#374151]">
                <p className="display text-[#F9FAFB]">Turn Any Fashion Image</p>
                <p className="text-xs text-[#9CA3AF] font-medium">Display · 48px · Weight 800 · -1.5px tracking</p>
              </div>

              <div className="space-y-2 pb-6 border-b border-[#374151]">
                <h1 className="h1 text-[#F9FAFB]">StitchSpec Results</h1>
                <p className="text-xs text-[#9CA3AF] font-medium">H1 · 32px · Weight 700 · -0.8px tracking</p>
              </div>

              <div className="space-y-2 pb-6 border-b border-[#374151]">
                <h2 className="h2 text-[#F9FAFB]">Estimated Measurements</h2>
                <p className="text-xs text-[#9CA3AF] font-medium">H2 · 24px · Weight 700</p>
              </div>

              <div className="space-y-2 pb-6 border-b border-[#374151]">
                <h3 className="h3 text-[#F9FAFB]">Bodycon Dress Detected</h3>
                <p className="text-xs text-[#9CA3AF] font-medium">H3 · 20px · Weight 600</p>
              </div>

              <div className="space-y-2 pb-6 border-b border-[#374151]">
                <h4 className="h4 text-[#F9FAFB]">Construction Notes</h4>
                <p className="text-xs text-[#9CA3AF] font-medium">H4 · 18px · Weight 600</p>
              </div>

              <div className="space-y-2 pb-6 border-b border-[#374151]">
                <p className="body-lg text-[#D1D5DB]">Upload a design. Get measurements, a body preview, and a production spec — in seconds.</p>
                <p className="text-xs text-[#9CA3AF] font-medium">Body Large · 16px · Weight 400 · Line-height 1.7</p>
              </div>

              <div className="space-y-2 pb-6 border-b border-[#374151]">
                <p className="body-sm text-[#D1D5DB]">These measurements are AI-estimated ranges.</p>
                <p className="text-xs text-[#9CA3AF] font-medium">Body Small · 14px · Weight 400</p>
              </div>

              <div className="space-y-2">
                <p className="caption text-[#9CA3AF]">GARMENT DETECTED · 98% CONFIDENCE</p>
                <p className="text-xs text-[#9CA3AF] font-medium">Caption · 12px · Weight 500 · Uppercase · 0.3px tracking</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
