'use client';

import React from 'react';
import { Sparkles, ScanLine, Ruler } from 'lucide-react';

export function HeroGraphic() {
  return (
    <div className="relative w-full aspect-square max-w-[500px] flex items-center justify-center group perspective-1000 hidden md:flex">
      <style>
        {`
          .perspective-1000 { perspective: 1000px; }
          .float-slow { animation: floating 6s ease-in-out infinite; }
          .float-delayed { animation: floating 6s ease-in-out infinite 2s; }
          .float-fast { animation: floating 4s ease-in-out infinite 1s; }
          
          .scan-beam { animation: scanUpDown 3s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate; }
          .draw-path { stroke-dasharray: 600; stroke-dashoffset: 600; animation: drawIn 4s ease-in-out infinite alternate; }
          .pulse-glow { animation: pulseGlow 3s ease-in-out infinite alternate; }

          @keyframes floating {
            0% { transform: translateY(0px) rotateX(5deg) rotateY(-5deg); }
            50% { transform: translateY(-15px) rotateX(8deg) rotateY(-2deg); }
            100% { transform: translateY(0px) rotateX(5deg) rotateY(-5deg); }
          }
          @keyframes scanUpDown {
            0% { transform: translateY(10%); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: translateY(90%); opacity: 0; }
          }
          @keyframes drawIn { 100% { stroke-dashoffset: 0; } }
          @keyframes pulseGlow {
            0% { opacity: 0.4; filter: drop-shadow(0 0 10px rgba(79,70,229,0.4)); }
            100% { opacity: 1; filter: drop-shadow(0 0 25px rgba(79,70,229,0.8)); }
          }
          .glass-panel {
            background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255,255,255,0.1);
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
          }
        `}
      </style>

      {/* Abstract Glowing Aura Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#4F46E5]/30 via-transparent to-[#10B981]/20 blur-3xl rounded-full mix-blend-screen scale-110 pulse-glow" />

      {/* Main 3D Floating Glass Plate */}
      <div className="relative w-[340px] h-[460px] glass-panel rounded-[32px] float-slow overflow-hidden flex items-center justify-center">
        
        {/* Intricate Blueprint Grid bg */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-[size:16px_16px]" />
        
        {/* SVG Core Animation */}
        <svg viewBox="0 0 200 400" className="w-full h-full absolute drop-shadow-[0_0_15px_rgba(79,70,229,0.3)]">
           {/* Center guideline */}
           <line x1="100" y1="20" x2="100" y2="380" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 4" />
           
           {/* Sophisticated Dress Wireframe (Symmetrical) */}
           <path className="draw-path" d="M 100 50 C 130 60 140 100 130 150 C 120 180 90 190 80 250 C 70 310 110 380 100 380" stroke="#4F46E5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
           <path className="draw-path" d="M 100 50 C 70 60 60 100 70 150 C 80 180 110 190 120 250 C 130 310 90 380 100 380" stroke="#A78BFA" strokeWidth="2.5" fill="none" strokeLinecap="round" style={{ animationDelay: '0.2s' }} />
           
           {/* Horizontal connectors */}
           <path d="M 65 100 L 135 100" stroke="#A78BFA" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
           <path d="M 70 150 L 130 150" stroke="#A78BFA" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
           <path d="M 85 200 L 115 200" stroke="#A78BFA" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
           <path d="M 75 250 L 125 250" stroke="#A78BFA" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

           {/* Precision Mapping Nodes */}
           <circle cx="65" cy="100" r="3.5" fill="#F9FAFB" className="pulse-glow" />
           <circle cx="135" cy="100" r="3.5" fill="#F9FAFB" className="pulse-glow" style={{ animationDelay: '0.5s' }} />
           <circle cx="70" cy="150" r="3.5" fill="#F9FAFB" className="pulse-glow" style={{ animationDelay: '0.2s' }} />
           <circle cx="130" cy="150" r="3.5" fill="#F9FAFB" className="pulse-glow" style={{ animationDelay: '0.8s' }} />
           <circle cx="85" cy="200" r="3.5" fill="#F9FAFB" className="pulse-glow" style={{ animationDelay: '0.4s' }} />
           <circle cx="115" cy="200" r="3.5" fill="#F9FAFB" className="pulse-glow" style={{ animationDelay: '0.6s' }} />
           <circle cx="75" cy="250" r="3.5" fill="#F9FAFB" className="pulse-glow" style={{ animationDelay: '0.1s' }} />
           <circle cx="125" cy="250" r="3.5" fill="#F9FAFB" className="pulse-glow" style={{ animationDelay: '0.9s' }} />

           {/* Animated Scanning Matrix Line */}
           <g className="scan-beam">
             <line x1="20" y1="0" x2="180" y2="0" stroke="#10B981" strokeWidth="2.5" style={{ filter: 'drop-shadow(0 0 10px #10B981)' }} />
             <polygon points="100,-80 20,0 180,0" fill="url(#laserGrad)" />
           </g>

           <defs>
             <linearGradient id="laserGrad" x1="0" y1="1" x2="0" y2="0">
               <stop offset="0%" stopColor="#10B981" stopOpacity="0.4" />
               <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
             </linearGradient>
           </defs>
        </svg>

        {/* Center overlay badge - processing */}
        <div className="absolute top-6 flex items-center gap-2 bg-[#111827]/80 border border-[#374151] px-4 py-1.5 rounded-full backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
          <span className="text-[11px] font-bold text-[#F9FAFB] uppercase tracking-wider">AI Analysis Active</span>
        </div>
      </div>

      {/* Floating Measurement Cards */}
      <div className="absolute top-[20%] -left-8 float-delayed bg-[#1F2937]/90 backdrop-blur-lg border border-[#4B5563] shadow-2xl rounded-[16px] p-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#4F46E5]/20 flex items-center justify-center border border-[#4F46E5]/30">
          <ScanLine className="w-4 h-4 text-[#A78BFA]" />
        </div>
        <div>
          <p className="text-[10px] text-[#9CA3AF] font-medium uppercase tracking-wider">Structure</p>
          <p className="text-sm font-bold text-[#F9FAFB]">A-Line Dress</p>
        </div>
      </div>

      <div className="absolute bottom-[25%] -right-8 float-fast bg-[#1F2937]/90 backdrop-blur-lg border border-[#4B5563] shadow-2xl rounded-[16px] p-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#10B981]/20 flex items-center justify-center border border-[#10B981]/30">
          <Ruler className="w-4 h-4 text-[#10B981]" />
        </div>
        <div>
          <p className="text-[10px] text-[#9CA3AF] font-medium uppercase tracking-wider">Est. Waist</p>
          <p className="text-sm font-bold text-[#F9FAFB]">64–68 cm</p>
        </div>
      </div>

    </div>
  );
}
