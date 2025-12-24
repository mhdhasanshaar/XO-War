import React, { useEffect, useRef } from 'react';
import { Icons } from '../constants.ts';
import type { ThemeProfile, WinResult } from '../constants.ts';

interface GameResultModalProps {
  isOpen: boolean;
  winResult: WinResult | null;
  isDraw: boolean;
  winnerProfile?: ThemeProfile;
  onRestart: () => void;
  onClose: () => void;
}

const GameResultModal: React.FC<GameResultModalProps> = ({
  isOpen,
  winResult,
  isDraw,
  winnerProfile,
  onRestart,
  onClose,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Confetti Logic
  useEffect(() => {
    if (!isOpen || !winResult) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    const colors = ['#f43f5e', '#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        vx: Math.random() * 4 - 2,
        vy: Math.random() * 4 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 4,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 10 - 5
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();

        // Reset if off screen
        if (p.y > canvas.height) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isOpen, winResult]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/60 dark:bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Confetti Canvas (Only if Win) */}
      {winResult && (
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
      )}

      {/* Modal Card */}
      <div className="relative z-10 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 p-8 rounded-2xl shadow-2xl max-w-sm w-full mx-4 flex flex-col items-center text-center transform transition-all animate-bounce-short">
        
        {/* Header Icon */}
        <div className="mb-6">
          {winResult && winnerProfile ? (
            <div className="relative">
               <div className={`absolute inset-0 blur-xl opacity-50 ${winnerProfile.colorClass.replace('text-', 'bg-')}`}></div>
               <winnerProfile.Icon className="w-24 h-24 relative z-10 animate-bounce" />
               <Icons.Trophy className="w-12 h-12 absolute -bottom-2 -right-2 z-20" />
            </div>
          ) : (
            <div className="relative">
              <div className="absolute inset-0 bg-slate-400 blur-xl opacity-30"></div>
              <div className="w-24 h-24 flex items-center justify-center">
                 <Icons.X className="w-12 h-12 absolute left-0 opacity-50 rotate-[-15deg]" />
                 <Icons.O className="w-12 h-12 absolute right-0 opacity-50 rotate-[15deg]" />
              </div>
            </div>
          )}
        </div>

        {/* Title */}
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-400 mb-2">
          {winResult ? 'VICTORY!' : 'DRAW!'}
        </h2>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-400 mb-8 font-medium">
          {winResult && winnerProfile ? (
            <>
              <span className={`${winnerProfile.colorClass} font-bold text-lg`}>{winnerProfile.name}</span> takes the crown!
            </>
          ) : (
            "Well played! It's an even match."
          )}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 w-full">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-xl font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors border border-gray-200 dark:border-slate-700"
          >
            View Board
          </button>
          <button
            onClick={onRestart}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-slate-900 transition-transform active:scale-95 shadow-lg ${
               winResult && winnerProfile 
               ? 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:brightness-110 shadow-orange-500/20' 
               : 'bg-gradient-to-r from-blue-400 to-indigo-500 hover:brightness-110 shadow-indigo-500/20'
            }`}
          >
            Play Again
          </button>
        </div>

      </div>
    </div>
  );
};

export default GameResultModal;
