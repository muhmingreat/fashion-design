'use client';

import Link from 'next/link';
import { UploadCloud, Play, CheckCircle } from 'lucide-react';
import { HeroGraphic } from './hero-graphic';
import { Reveal } from './reveal';

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 md:px-6 bg-[#111827] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-32 right-0 w-96 h-96 bg-[#4F46E5] rounded-full blur-3xl opacity-[0.15] -z-10" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#A78BFA] rounded-full blur-3xl opacity-[0.1] -z-10" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <Reveal direction="up" delay={0}>
          <div className="flex flex-col gap-8">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 w-fit px-3 py-1.5 rounded-full bg-[#1F2937] border border-[#374151] shadow-lg shadow-indigo-500/10">
              <div className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-[#A78BFA] uppercase tracking-wider">
                AI-Powered Garment Analysis
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="display text-[#F9FAFB]">
                Turn Any Fashion Image
              </h1>
              <h1 className="display bg-gradient-to-r from-[#4F46E5] to-[#A78BFA] bg-clip-text text-transparent">
                Into a Tailor-Ready Brief.
              </h1>
            </div>

            {/* Subheading */}
            <p className="body-lg text-[#D1D5DB] max-w-md">
              Upload a design. Get measurements, a body preview, and a production spec — in seconds. Built for tailors and fashion designers.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/upload"
                className="btn-primary h-14 px-8 text-base flex items-center justify-center gap-2 group"
              >
                <UploadCloud className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                Upload Your Design
              </Link>
              <button className="btn-secondary h-14 px-8 text-base flex items-center justify-center gap-2 group">
                <Play className="w-5 h-5 text-[#A78BFA] fill-current group-hover:scale-110 transition-transform" />
                See How It Works
              </button>
            </div>

            {/* Trust Row */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="flex items-center gap-2 hover:translate-x-1 transition-transform">
                <CheckCircle className="w-5 h-5 text-[#10B981]" />
                <span className="text-sm text-[#9CA3AF]">No account needed</span>
              </div>
              <div className="flex items-center gap-2 hover:translate-x-1 transition-transform">
                <CheckCircle className="w-5 h-5 text-[#10B981]" />
                <span className="text-sm text-[#9CA3AF]">Results in under 5 secs</span>
              </div>
              <div className="flex items-center gap-2 hover:translate-x-1 transition-transform">
                <CheckCircle className="w-5 h-5 text-[#10B981]" />
                <span className="text-sm text-[#9CA3AF]">Export as PDF</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Visual - Elaborate Motion Graphic */}
        <Reveal direction="left" delay={200}>
          <HeroGraphic />
        </Reveal>
      </div>
    </section>
  );
}
