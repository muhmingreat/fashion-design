'use client';

import { BarChart3, Fingerprint, ScissorsSquare, Sparkles } from 'lucide-react';
import { Reveal } from './reveal';

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 md:px-6 bg-[#111827] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_var(--tw-gradient-stops))] from-[#4F46E5]/10 via-[#111827] to-[#111827] -z-10" />

      <div className="max-w-6xl mx-auto space-y-32">
        {/* Feature 1 - Measurements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <Reveal direction="right">
            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1F2937]/50 border border-[#374151] w-fit backdrop-blur-sm">
                <BarChart3 className="w-4 h-4 text-[#A78BFA]" />
                <span className="text-xs font-semibold text-[#A78BFA] uppercase tracking-wider">
                  Measurement Estimation
                </span>
              </div>
              <h3 className="h3 text-[#F9FAFB] leading-tight">
                Precision Ranges <br/> You Can Trust
              </h3>
              <p className="body-lg text-[#D1D5DB] max-w-lg">
                StitchSpec estimates shoulder width, chest, waist, hip, sleeve, and garment length — each with intelligent confidence indicators driven by standard tailoring proportions.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={200}>
            <div className="card relative group bg-[#1F2937]/80 backdrop-blur-lg border border-[#374151] hover:border-[#4F46E5]/50 hover:shadow-[0_0_40px_-15px_rgba(79,70,229,0.3)] transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5]/5 to-transparent rounded-[16px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="space-y-6 relative z-10">
                {/* Measurement Row 1 */}
                <div className="space-y-2 group/row">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#D1D5DB] group-hover/row:text-white transition-colors">Chest</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-[#F9FAFB]">86–90 cm</span>
                      <span className="text-[10px] px-2 py-0.5 bg-[#10B981]/20 text-[#10B981] rounded-sm font-bold uppercase tracking-wider">High</span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-[#374151] rounded-full overflow-hidden">
                    <div className="w-[85%] h-full bg-[#10B981] rounded-full group-hover/row:shadow-[0_0_10px_#10B981] transition-all" />
                  </div>
                </div>

                {/* Measurement Row 2 */}
                <div className="space-y-2 group/row">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#D1D5DB] group-hover/row:text-white transition-colors">Waist</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-[#F9FAFB]">68–72 cm</span>
                      <span className="text-[10px] px-2 py-0.5 bg-[#F59E0B]/20 text-[#F59E0B] rounded-sm font-bold uppercase tracking-wider">Med</span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-[#374151] rounded-full overflow-hidden">
                    <div className="w-[55%] h-full bg-[#F59E0B] rounded-full group-hover/row:shadow-[0_0_10px_#F59E0B] transition-all" />
                  </div>
                </div>

                {/* Measurement Row 3 */}
                <div className="space-y-2 group/row">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#D1D5DB] group-hover/row:text-white transition-colors">Hip</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-[#F9FAFB]">92–96 cm</span>
                      <span className="text-[10px] px-2 py-0.5 bg-[#10B981]/20 text-[#10B981] rounded-sm font-bold uppercase tracking-wider">High</span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-[#374151] rounded-full overflow-hidden">
                    <div className="w-[85%] h-full bg-[#10B981] rounded-full group-hover/row:shadow-[0_0_10px_#10B981] transition-all" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Feature 2 - Body Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <Reveal direction="right" delay={100}>
            <div className="card flex flex-col items-center justify-center min-h-[400px] bg-[#1F2937]/50 backdrop-blur-sm relative group overflow-hidden border-[#374151] hover:border-[#A78BFA]/50 transition-colors duration-700">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#A78BFA]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Animated Avatar Box */}
              <div className="relative mb-8 transform group-hover:scale-105 transition-transform duration-700 ease-out">
                {/* Glowing rings */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[#A78BFA]/30 animate-[spin_10s_linear_infinite] opacity-50" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-[#4F46E5]/40 animate-[spin_8s_linear_infinite_reverse] opacity-50" />

                <svg viewBox="0 0 100 140" className="w-32 h-40 relative z-10 drop-shadow-[0_0_10px_rgba(167,139,250,0.3)]">
                  {/* Head */}
                  <circle cx="50" cy="20" r="10" stroke="#9CA3AF" strokeWidth="2" fill="none" />
                  {/* Body wire */}
                  <rect x="42" y="32" width="16" height="30" stroke="#9CA3AF" strokeWidth="2" fill="none" rx="4" />
                  {/* Arms */}
                  <path d="M 42 38 Q 25 45 25 60 M 58 38 Q 75 45 75 60" stroke="#9CA3AF" strokeWidth="2" fill="none" strokeLinecap="round" />
                  {/* Legs */}
                  <path d="M 45 62 L 40 90 M 55 62 L 60 90" stroke="#9CA3AF" strokeWidth="2" fill="none" strokeLinecap="round" />

                  {/* Garment Overlay */}
                  <defs>
                    <linearGradient id="garmentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>
                  <path d="M 42 35 Q 50 32 58 35 L 62 60 Q 50 80 50 85 Q 50 80 38 60 Z" fill="url(#garmentGradient)" className="group-hover:drop-shadow-[0_0_15px_rgba(167,139,250,0.6)] transition-all duration-700" />
                </svg>
              </div>

              {/* Controls */}
              <div className="flex gap-3 flex-wrap justify-center relative z-10">
                <button className="px-4 py-1.5 text-xs font-semibold bg-[#111827] text-[#D1D5DB] border border-[#374151] rounded-full group-hover:border-[#A78BFA]/50 group-hover:text-white transition-all shadow-md">
                  Rotate
                </button>
                <button className="px-4 py-1.5 text-xs font-semibold bg-[#111827] text-[#D1D5DB] border border-[#374151] rounded-full group-hover:border-[#A78BFA]/50 group-hover:text-white transition-all shadow-md">
                  Switch Body
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" delay={300}>
            <div className="flex flex-col gap-6 md:pl-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1F2937]/50 border border-[#374151] w-fit backdrop-blur-sm">
                <Fingerprint className="w-4 h-4 text-[#10B981]" />
                <span className="text-xs font-semibold text-[#10B981] uppercase tracking-wider">
                  Body Preview
                </span>
              </div>
              <h3 className="h3 text-[#F9FAFB] leading-tight">
                See the Design <br/> Before It&apos;s Cut
              </h3>
              <p className="body-lg text-[#D1D5DB] max-w-lg">
                The interactive avatar overlay lets you adjust height, gender, and body shape to directly visualise how the generated garment spec will drape and fit in reality.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Feature 3 - Tailor Pack */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <Reveal direction="right" delay={100}>
            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1F2937]/50 border border-[#374151] w-fit backdrop-blur-sm">
                <ScissorsSquare className="w-4 h-4 text-[#F59E0B]" />
                <span className="text-xs font-semibold text-[#F59E0B] uppercase tracking-wider">
                  Tailor Pack PDF
                </span>
              </div>
              <h3 className="h3 text-[#F9FAFB] leading-tight">
                Everything Your Tailor <br/> Needs — In One Doc
              </h3>
              <p className="body-lg text-[#D1D5DB] max-w-lg">
                Automatically generate a structured production brief containing garment type, precise measurements, construction notes, fabric suggestions, and reference imagery.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={300}>
            {/* PDF Mock Card Container */}
            <div className="relative h-72 flex items-center justify-center group perspective-1000">
              {/* Back Card shadow */}
              <div className="absolute w-[280px] h-full bg-[#4B5563] rounded-[16px] transform -rotate-6 translate-x-4 opacity-30 group-hover:-rotate-12 group-hover:translate-x-8 transition-transform duration-700 ease-out" />
              <div className="absolute w-[280px] h-full bg-[#374151] rounded-[16px] transform -rotate-3 translate-x-2 opacity-60 group-hover:-rotate-6 group-hover:translate-x-4 transition-transform duration-700 ease-out" />
              
              {/* Front PDF Mock */}
              <div className="relative bg-[#F9FAFB] rounded-[16px] p-6 w-[280px] h-full shadow-2xl transform group-hover:scale-105 group-hover:-rotate-2 transition-all duration-700 ease-out border border-white">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#E5E7EB] to-transparent rounded-bl-3xl opacity-50" />
                
                <div className="space-y-4">
                  <div className="flex justify-between items-start pt-2">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1 text-[#4F46E5]">
                        <Sparkles className="w-3 h-3" />
                        <p className="text-[10px] font-bold tracking-widest uppercase">StitchSpec Brief</p>
                      </div>
                      <p className="text-sm font-black text-[#111827]">Bodycon Dress</p>
                    </div>
                    {/* Placeholder for uploaded image */}
                    <div className="w-12 h-14 bg-gradient-to-br from-[#4F46E5] to-[#A78BFA] rounded shadow-inner" />
                  </div>
                  
                  <div className="w-full h-px bg-[#E5E7EB]" />
                  
                  <div className="space-y-2.5">
                    <div className="flex justify-between text-[#374151] border-b border-[#F3F4F6] pb-1">
                      <span className="text-[11px] font-bold">Chest</span>
                      <span className="text-[11px]">86–90 cm</span>
                    </div>
                    <div className="flex justify-between text-[#374151] border-b border-[#F3F4F6] pb-1">
                      <span className="text-[11px] font-bold">Waist</span>
                      <span className="text-[11px]">68–72 cm</span>
                    </div>
                    <div className="flex justify-between text-[#374151] border-b border-[#F3F4F6] pb-1">
                      <span className="text-[11px] font-bold">Hip</span>
                      <span className="text-[11px]">92–96 cm</span>
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mb-1">Fabric Notes</p>
                    <p className="text-[11px] text-[#374151] bg-[#F3F4F6] p-2 rounded leading-tight">
                      Use medium stretch fabric (Crepe or Jersey). Ensure proper lining at the bodice.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
