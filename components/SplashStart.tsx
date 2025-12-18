import React, { useState, useEffect } from 'react';

interface SplashStartProps {
  onStart: () => void;
}

export const SplashStart: React.FC<SplashStartProps> = ({ onStart }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Cosmetic progress bar animation
    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 80);

    // Automatic transition after 1 second (1000ms)
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
      // Wait for exit animation to finish before calling onStart
      const finishTimer = setTimeout(() => {
        setIsVisible(false);
        onStart();
      }, 800);
      return () => clearTimeout(finishTimer);
    }, 1000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(exitTimer);
    };
  }, [onStart]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center bg-slate-950 transition-all duration-700 ease-in-out ${isExiting ? 'opacity-0 scale-110 blur-xl' : 'opacity-100'}`}>
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent animate-pulse-slow"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        
        {/* Scanning lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none"></div>
      </div>

      <div className="relative flex flex-col items-center">
        {/* Logo Animation */}
        <div className="mb-8 relative">
          <div className="flex gap-4">
             <div className="w-20 h-20 rounded-3xl border-4 border-rose-500 flex items-center justify-center bg-slate-900 shadow-[0_0_30px_rgba(244,63,94,0.4)] animate-[float_4s_ease-in-out_infinite]">
                <span className="text-4xl font-black text-rose-500 italic">X</span>
             </div>
             <div className="w-20 h-20 rounded-full border-4 border-cyan-500 flex items-center justify-center bg-slate-900 shadow-[0_0_30px_rgba(34,211,238,0.4)] animate-[float_4s_ease-in-out_1s_infinite]">
                <span className="text-4xl font-black text-cyan-500 italic">O</span>
             </div>
          </div>
        </div>

        <div className="text-center mb-12">
           <h1 className="text-6xl font-black italic tracking-tighter text-white mb-2 animate-pulse">XO WAR</h1>
           <p className="text-xs font-black uppercase text-indigo-500 tracking-[0.5em] opacity-80">Tactical Combat Simulator</p>
        </div>

        {/* Status Bar */}
        <div className="w-64">
           <div className="space-y-4">
              <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                 <div 
                   className="h-full bg-indigo-500 transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.5)]" 
                   style={{ width: `${loadingProgress}%` }}
                 ></div>
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-center animate-pulse">
                 {loadingProgress < 100 ? 'Calibrating Neural Links...' : 'Neural Link Established'}
              </p>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
      `}</style>
    </div>
  );
};
