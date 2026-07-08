import React from 'react';

export function Logo({ className = '', size = 28 }: { className?: string; size?: number | string }) {
  return (
    <div 
      className={`relative shrink-0 flex items-center justify-center group ${className}`} 
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full transform transition-transform duration-500 ease-out group-hover:scale-105"
      >
        <style>
          {`
            .logo-main {
              stroke-dasharray: 260;
              stroke-dashoffset: 260;
              animation: drawS 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            @keyframes drawS {
              0% { stroke-dashoffset: 260; }
              100% { stroke-dashoffset: 0; }
            }
            .logo-dot {
              animation: popDot 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards 0.8s;
              opacity: 0;
            }
            @keyframes popDot {
              0% { transform: scale(0); opacity: 0; }
              100% { transform: scale(1); opacity: 1; }
            }
            .logo-accent {
              animation: popDot 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards 1s;
              opacity: 0;
            }
          `}
        </style>
        
        {/* Main Isometric S Thread */}
        <path
          className="logo-main"
          d="M 80 30 L 50 10 L 20 30 L 50 50 L 80 70 L 50 90 L 20 70"
          stroke="#F9FAFB"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* Precision Point Top */}
        <circle 
          className="logo-dot"
          cx="50" cy="30" r="7" 
          fill="#4F46E5" 
          style={{ transformOrigin: '50px 30px' }}
        />

        {/* Precision Point Bottom */}
        <circle 
          className="logo-accent"
          cx="50" cy="70" r="7" 
          fill="#4F46E5" 
          style={{ transformOrigin: '50px 70px' }}
        />
      </svg>
    </div>
  );
}
