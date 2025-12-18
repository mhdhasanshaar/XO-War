
import React from 'react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SOCIAL_LINKS = [
  { 
    name: 'Facebook', 
    url: 'https://www.facebook.com/Mhd.hasan.Alshaar/', 
    svg: <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  },
  { 
    name: 'Instagram', 
    url: 'https://www.instagram.com/mhd.hasan.alshaar/', 
    svg: <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.01 3.81.058 1.026.048 1.728.21 2.341.448a4.723 4.723 0 011.67 1.087 4.722 4.722 0 011.087 1.67c.238.613.4 1.315.448 2.341.048 1.026.058 1.38.058 3.81s-.01 2.784-.058 3.81c-.048 1.026-.21 1.728-.448 2.341a4.722 4.722 0 01-1.087 1.67 4.723 4.723 0 01-1.67 1.087c-.613.238-1.315.4-2.341.448-1.026.048-1.38.058-3.81.058s-2.784-.01-3.81-.058c-1.026-.048-1.728-.21-2.341-.448a4.723 4.723 0 01-1.67-1.087 4.722 4.722 0 01-1.087-1.67c-.238-.613-.4-1.315-.448-2.341C2.01 14.784 2 14.43 2 12s.01-2.784.058-3.81c.048-1.026.21-1.728.448-2.341a4.722 4.722 0 011.087-1.67 4.723 4.723 0 011.67-1.087c.613-.238 1.315-.4 2.341-.448C9.53 2.01 9.884 2 12.315 2zM12 6.865A5.135 5.135 0 1017.135 12 5.135 5.135 0 0012 6.865zm0 8.468A3.333 3.333 0 1115.333 12 3.333 3.333 0 0112 15.333zm5.338-8.997a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" clipRule="evenodd" />
  },
  { 
    name: 'LinkedIn', 
    url: 'https://www.linkedin.com/in/mhd-hasan-alshaar', 
    svg: <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  },
  { 
    name: 'Telegram', 
    url: 'https://t.me/mhd_hasan_alshaar', 
    svg: <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.14-.307.28-.595.28l.213-3.033 5.518-4.977c.24-.213-.054-.331-.372-.121l-6.822 4.295-2.94-.919c-.64-.203-.654-.64.135-.954l11.495-4.43c.533-.196 1 .123.868.907z" />
  },
  { 
    name: 'Behance', 
    url: 'https://www.behance.net/mhd_hasan_alshaar', 
    svg: <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /> // Note: Placeholder simplified path, ideally specific Behance path
  },
  { 
    name: 'WhatsApp', 
    url: 'https://api.whatsapp.com/send?phone=963949802539', 
    svg: <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  },
];

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div 
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-md transition-opacity duration-300 animate-fade-in" 
        onClick={onClose}
      ></div>
      
      <div className="relative bg-white dark:bg-slate-900 w-full max-w-[360px] rounded-[3rem] shadow-2xl border border-gray-200 dark:border-slate-800 overflow-hidden transform transition-all duration-300 animate-[scaleIn_0.3s_ease-out]">
        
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
          
          <div className="space-y-5 mb-8">
            <div className="flex gap-4 items-center">
               <div className="w-10 h-10 rounded-2xl bg-amber-500/10 flex items-center justify-center flex-shrink-0 border border-amber-500/20">
                  <img src="https://img.icons8.com/3d-fluency/94/infinity.png" className="w-6 h-6 object-contain" />
               </div>
               <div>
                  <h3 className="font-black text-[10px] uppercase text-amber-600">Infinite Logic</h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold leading-tight">Old marks vanish. Plan ahead.</p>
               </div>
            </div>

            <div className="flex gap-4 items-center">
               <div className="w-10 h-10 rounded-2xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                  <img src="https://img.icons8.com/3d-fluency/94/bot.png" className="w-6 h-6 object-contain" />
               </div>
               <div>
                  <h3 className="font-black text-[10px] uppercase text-blue-600">Smart Combat</h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold leading-tight">Adaptive AI for all modes.</p>
               </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-slate-800 flex flex-col items-center">
             <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">Developed By</p>
             <h4 className="text-sm font-black text-slate-800 dark:text-white mb-6">Mhd Hasan Al-Shaar</h4>
             
             <div className="flex flex-wrap justify-center gap-3">
               {SOCIAL_LINKS.map((link) => (
                 <a 
                   key={link.name} 
                   href={link.url} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:scale-110 active:scale-95 transition-all shadow-lg"
                   title={link.name}
                 >
                   <svg 
                     className="w-5 h-5 fill-current" 
                     viewBox="0 0 24 24" 
                     xmlns="http://www.w3.org/2000/svg"
                   >
                     {link.svg}
                   </svg>
                 </a>
               ))}
             </div>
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
