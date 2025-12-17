
import React from 'react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      {/* Backdrop with Fade In */}
      <div 
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-md transition-opacity duration-300 animate-fade-in" 
        onClick={onClose}
      ></div>
      
      {/* Modal with Scale/Fade Animation */}
      <div className="relative bg-white dark:bg-slate-900 w-full max-w-[360px] rounded-[3rem] shadow-2xl border border-gray-200 dark:border-slate-800 overflow-hidden transform transition-all duration-300 animate-[scaleIn_0.3s_ease-out]">
        
        {/* Header Decor */}
        <div className="h-28 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 relative flex items-center justify-center">
           <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
           <img src="https://img.icons8.com/3d-fluency/188/trophy.png" className="w-16 h-16 object-contain drop-shadow-2xl animate-bounce-slow" />
           <button onClick={onClose} className="absolute top-5 right-5 p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
           </button>
        </div>

        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-xl font-black italic tracking-tighter text-slate-900 dark:text-white">TACTICAL XO</h2>
            <p className="text-[10px] font-black uppercase text-indigo-500 tracking-[0.3em]">War Protocol</p>
          </div>
          
          <div className="space-y-5">
            {/* Feature 1 */}
            <div className="flex gap-4 items-center">
               <div className="w-10 h-10 rounded-2xl bg-amber-500/10 flex items-center justify-center flex-shrink-0 border border-amber-500/20">
                  <img src="https://img.icons8.com/3d-fluency/94/infinity.png" className="w-6 h-6 object-contain" />
               </div>
               <div>
                  <h3 className="font-black text-[10px] uppercase text-amber-600">Infinite Logic</h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold leading-tight">Old marks vanish. Plan ahead.</p>
               </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-4 items-center">
               <div className="w-10 h-10 rounded-2xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                  <img src="https://img.icons8.com/3d-fluency/94/bot.png" className="w-6 h-6 object-contain" />
               </div>
               <div>
                  <h3 className="font-black text-[10px] uppercase text-blue-600">Smart Combat</h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold leading-tight">Adaptive AI for all modes.</p>
               </div>
            </div>

            {/* Feature 3 */}
            <div className="flex gap-4 items-center">
               <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0 border border-emerald-500/20">
                  <img src="https://img.icons8.com/3d-fluency/94/ruler.png" className="w-6 h-6 object-contain" />
               </div>
               <div>
                  <h3 className="font-black text-[10px] uppercase text-emerald-600">Multi-Grid</h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold leading-tight">From 3x3 up to 6x6 battlefields.</p>
               </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center">
             <button onClick={onClose} className="w-full py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:scale-105 active:scale-95 transition-all">
                Dismiss Intel
             </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
      `}</style>
    </div>
  );
};
