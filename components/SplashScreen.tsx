
import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';

interface Props {
  onComplete: () => void;
  isDarkMode: boolean;
}

const LOADING_MESSAGES = [
  "Initializing Neuro-Adaptive Engine...",
  "Calibrating Sensory Profiles...",
  "Connecting to Gemini AI...",
  "Preparing Multimodal Interface..."
];

export const SplashScreen: React.FC<Props> = ({ onComplete, isDarkMode }) => {
  const [phase, setPhase] = useState(0);
  const [loadingText, setLoadingText] = useState(LOADING_MESSAGES[0]);

  useEffect(() => {
    // Animation Timeline
    const timers = [
      setTimeout(() => setPhase(1), 100),   // Start logo animation
      setTimeout(() => setPhase(2), 1000),  // Start text animation
      setTimeout(() => setPhase(3), 5500),  // Start exit fade
      setTimeout(onComplete, 6200)          // Unmount
    ];

    // Cycle text
    let msgIndex = 0;
    const textInterval = setInterval(() => {
        msgIndex = (msgIndex + 1) % LOADING_MESSAGES.length;
        setLoadingText(LOADING_MESSAGES[msgIndex]);
    }, 1200);

    return () => {
        timers.forEach(clearTimeout);
        clearInterval(textInterval);
    };
  }, [onComplete]);

  // Dynamic Background style
  const bgClass = isDarkMode 
    ? 'bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950' 
    : 'bg-slate-50 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/40 via-slate-50 to-slate-50';
    
  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden ${bgClass} transition-opacity duration-700 ${phase === 3 ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse ${isDarkMode ? 'bg-blue-500' : 'bg-blue-300'}`} style={{animationDuration: '4s'}}></div>
          <div className={`absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-20 animate-pulse ${isDarkMode ? 'bg-purple-500' : 'bg-purple-300'}`} style={{animationDuration: '5s', animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Container */}
        <div className={`transform transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${phase >= 1 ? 'scale-100 opacity-100 translate-y-0' : 'scale-50 opacity-0 translate-y-10'}`}>
            <div className={`w-32 h-32 md:w-40 md:h-40 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} drop-shadow-2xl`}>
            <Logo className="w-full h-full" />
            </div>
        </div>

        {/* Text Container */}
        <div className={`mt-8 text-center transform transition-all duration-1000 delay-200 ${phase >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
            <h1 className={`text-5xl md:text-6xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r ${isDarkMode ? 'from-white via-indigo-200 to-slate-400' : 'from-slate-900 via-indigo-800 to-slate-600'}`}>
            NeuroBridge
            </h1>
            <p className={`text-lg md:text-xl ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} font-medium tracking-wide`}>
            Education Adapted for You
            </p>
        </div>

        {/* Loading Indicator */}
        <div className={`mt-12 w-64 md:w-80 flex flex-col items-center transition-opacity duration-500 ${phase >= 2 ? 'opacity-100' : 'opacity-0'}`}>
            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative">
                <div 
                    className={`absolute top-0 left-0 h-full ${isDarkMode ? 'bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.5)]' : 'bg-indigo-600'} rounded-full transition-all ease-out`}
                    style={{ 
                        width: phase >= 2 ? '100%' : '0%',
                        transitionDuration: '4500ms'
                    }}
                />
            </div>
            
            {/* Cycling Status Text */}
            <div className="mt-4 h-6 relative overflow-hidden w-full text-center">
                 <p className={`text-xs md:text-sm font-mono uppercase tracking-widest ${isDarkMode ? 'text-indigo-300/80' : 'text-indigo-600/70'} animate-pulse`}>
                    {loadingText}
                 </p>
            </div>
        </div>
      </div>
    </div>
  );
};
