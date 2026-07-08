'use client';

import { ImagePlus, Cpu, UserCircle2, ArrowDownToLine } from 'lucide-react';
import { Reveal } from './reveal';

const steps = [
  {
    icon: ImagePlus,
    title: 'Upload',
    description: 'Drop your fashion image — sketch, photo, or reference.',
  },
  {
    icon: Cpu,
    title: 'Analyse',
    description: 'AI detects garment type, silhouette & proportions.',
  },
  {
    icon: UserCircle2,
    title: 'Preview',
    description: 'See the design on a body avatar. Adjust fit.',
  },
  {
    icon: ArrowDownToLine,
    title: 'Export',
    description: 'Download your complete Tailor Pack PDF.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 md:px-6 bg-[#111827] relative">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#4F46E5] rounded-full blur-[100px] opacity-[0.05] -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal direction="up">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1F2937] border border-[#374151] mb-6 shadow-md">
              <div className="w-1.5 h-1.5 bg-[#4F46E5] rounded-full shadow-[0_0_8px_#4F46E5]" />
              <span className="text-[11px] font-bold text-[#A78BFA] uppercase tracking-widest leading-none">
                Simple. Fast. Accurate.
              </span>
            </div>
            <h2 className="h2 text-[#F9FAFB] mb-4">
              From Inspiration to Production Brief
            </h2>
          </div>
        </Reveal>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 relative">
          
          {/* Background Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[68px] left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-[#4F46E5]/30 to-transparent -z-0" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={index} direction="up" delay={100 * index}>
                <div className="card relative z-10 flex flex-col gap-5 group hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.2)] hover:border-[#4F46E5]/40 transition-all duration-500 bg-[#1F2937]/90 backdrop-blur-sm overflow-hidden">
                  
                  {/* Hover Graphic Element */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#4F46E5]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Step Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-[14px] bg-[#111827] border border-[#374151] group-hover:border-[#4F46E5]/50 flex items-center justify-center text-white transition-colors duration-500 shadow-inner">
                      <Icon className="w-5 h-5 text-[#A78BFA] group-hover:text-[#F9FAFB] group-hover:scale-110 transition-all duration-500" strokeWidth={1.5} />
                    </div>
                    <span className="textStroke text-opacity-10 font-black text-5xl text-[#374151] select-none pointer-events-none group-hover:text-[#4F46E5]/20 transition-colors duration-500">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <div>
                    <h4 className="text-lg font-bold text-[#F9FAFB] mb-2">{step.title}</h4>
                    <p className="text-sm text-[#9CA3AF] leading-relaxed group-hover:text-[#D1D5DB] transition-colors">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
