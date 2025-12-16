
import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="logoGradient" x1="20" y1="100" x2="180" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" stopOpacity="1" offset="0%" />
        <stop stopColor="currentColor" stopOpacity="0.6" offset="100%" />
      </linearGradient>
    </defs>
    
    {/* Left Hemisphere Node */}
    <circle cx="60" cy="100" r="25" stroke="url(#logoGradient)" strokeWidth="12" className="animate-pulse" style={{animationDuration: '3s'}} />
    
    {/* Right Hemisphere Node */}
    <circle cx="140" cy="100" r="25" stroke="url(#logoGradient)" strokeWidth="12" className="animate-pulse" style={{animationDuration: '3s', animationDelay: '1.5s'}} />
    
    {/* The Bridge/Synapse */}
    <path 
      d="M85 100 L115 100" 
      stroke="currentColor" 
      strokeWidth="10" 
      strokeLinecap="round"
      strokeDasharray="40"
      strokeDashoffset="40"
      className="animate-[dash_2s_ease-in-out_infinite]"
    >
      <style>{`
        @keyframes dash {
          0% { stroke-dashoffset: 40; }
          50% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -40; }
        }
      `}</style>
    </path>
    
    {/* Orbiting particles */}
    <circle cx="60" cy="100" r="45" stroke="currentColor" strokeWidth="2" strokeDasharray="10 10" opacity="0.3" className="animate-[spin_10s_linear_infinite]" />
    <circle cx="140" cy="100" r="45" stroke="currentColor" strokeWidth="2" strokeDasharray="10 10" opacity="0.3" className="animate-[spin_10s_linear_reverse_infinite]" />
  </svg>
);
