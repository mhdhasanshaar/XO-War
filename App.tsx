import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Board } from './components/Board.tsx';
import SplashCursor from './components/SplashCursor.tsx';
import GameResultModal from './components/GameResultModal.tsx';
import { AboutModal } from './components/AboutModal.tsx';
import { SplashStart } from './components/SplashStart.tsx';
import type { PlayerId, SquareValue, WinResult } from './constants.ts';
import { THEMES, SOUNDS } from './constants.ts';
import { calculateWinner, checkDraw, getComputerMove } from './utils/gameLogic.ts';

type LogicMode = 'CLASSIC' | 'INFINITE';
type PlayMode = 'PVP' | 'PVE';
type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

const App: React.FC = () => {
  // --- حالة التطبيق الأساسية ---
  const [showSplash, setShowSplash] = useState(true);

  // --- إعدادات اللعبة ---
  const [gridSize, setGridSize] = useState<number>(3);
  const [logicMode, setLogicMode] = useState<LogicMode>('INFINITE');
  const [playMode, setPlayMode] = useState<PlayMode>('PVP');
  const [difficulty, setDifficulty] = useState<Difficulty>('MEDIUM');
  
  const [currentThemeKey, setCurrentThemeKey] = useState<string>('CLASSIC');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  
  const currentTheme = THEMES[currentThemeKey];

  // --- حالة اللعب النشطة ---
  const [squares, setSquares] = useState<SquareValue[]>(Array(3 * 3).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);
  const [p1Moves, setP1Moves] = useState<number[]>([]); // تتبع ترتيب حركات اللاعب الأول للنمط اللانهائي
  const [p2Moves, setP2Moves] = useState<number[]>([]); // تتبع ترتيب حركات اللاعب الثاني للنمط اللانهائي
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // عدد المربعات المطلوبة للفوز (في الشبكات الكبيرة تكون أقل من الحجم الكلي)
  const winLength = gridSize === 6 ? 5 : gridSize;

  // --- التحكم بالصوت والسمات ---
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) html.classList.add('dark');
    else html.classList.remove('dark');
  }, [isDarkMode]);

  const playSound = useCallback((type: keyof typeof SOUNDS) => {
    if (isMuted) return;
    try {
      const audio = new Audio(SOUNDS[type]);
      audio.volume = type === 'MOVE' ? 0.3 : 0.6;
      audio.play().catch(() => {});
    } catch (e) {}
  }, [isMuted]);

  // إعادة ضبط اللعبة بالكامل
  const resetGame = useCallback(() => {
    setSquares(Array(gridSize * gridSize).fill(null));
    setXIsNext(true);
    setIsModalOpen(false);
    setP1Moves([]);
    setP2Moves([]);
    prevGameState.current = { hasWon: false, isDraw: false };
  }, [gridSize]);

  useEffect(() => {
    resetGame();
  }, [gridSize, logicMode, playMode, resetGame]);

  // المتغيرات المشتقة للواجهة
  const currentPlayer: PlayerId = xIsNext ? 'P1' : 'P2';
  const currentPlayerProfile = xIsNext ? currentTheme.p1 : currentTheme.p2;
  
  const isStateSyncing = squares.length !== gridSize * gridSize;
  const winResult: WinResult | null = isStateSyncing ? null : calculateWinner(squares, gridSize);
  const isDraw: boolean = isStateSyncing ? false : (logicMode === 'INFINITE' ? false : checkDraw(squares, winResult));

  const prevGameState = useRef({ hasWon: false, isDraw: false });

  // مراقبة نتائج اللعبة لتشغيل الأصوات وإظهار النتائج
  useEffect(() => {
    const hasWon = winResult !== null;
    if (hasWon && !prevGameState.current.hasWon) {
      playSound('WIN');
      setTimeout(() => setIsModalOpen(true), 500);
    } else if (isDraw && !prevGameState.current.isDraw && !hasWon) {
      playSound('DRAW');
      setTimeout(() => setIsModalOpen(true), 500);
    }
    prevGameState.current = { hasWon, isDraw };
  }, [winResult, isDraw, playSound]);

  // معالجة حركة اللاعب
  const handleMove = useCallback((i: number, isComputer: boolean = false) => {
    if (squares[i] || winResult || isStateSyncing) return;
    if (playMode === 'PVE' && !xIsNext && !isComputer) return; // منع اللاعب من اللعب في دور الكمبيوتر

    playSound('MOVE');
    const nextSquares = squares.slice();
    
    // منطق الـ Infinite Logic: حذف أقدم حركة عند تجاوز الحد المسموح
    if (logicMode === 'INFINITE') {
      const currentQueue = xIsNext ? p1Moves : p2Moves;
      const setQueue = xIsNext ? setP1Moves : setP2Moves;

      if (currentQueue.length >= winLength) {
        const oldestIndex = currentQueue[0];
        nextSquares[oldestIndex] = null; // إزالة الحركة القديمة من المربعات
        const newQueue = [...currentQueue.slice(1), i];
        setQueue(newQueue);
      } else {
        setQueue([...currentQueue, i]);
      }
    }

    nextSquares[i] = currentPlayer;
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }, [squares, winResult, currentPlayer, xIsNext, playSound, isStateSyncing, logicMode, gridSize, p1Moves, p2Moves, winLength, playMode]);

  // تفعيل ذكاء الكمبيوتر عند الحاجة
  useEffect(() => {
    if (playMode === 'PVE' && !xIsNext && !winResult && !isDraw) {
      const timer = setTimeout(() => {
        const moveIndex = getComputerMove(squares, gridSize, difficulty);
        if (moveIndex !== -1) {
          handleMove(moveIndex, true);
        }
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [playMode, xIsNext, winResult, isDraw, squares, gridSize, difficulty, handleMove]);

  // رسالة الحالة الحالية
  const getStatusMessage = () => {
    if (winResult) {
      const winnerProfile = winResult.winner === 'P1' ? currentTheme.p1 : currentTheme.p2;
      return <span className={`${winnerProfile.colorClass} animate-pulse`}>Winner: {winnerProfile.name}!</span>;
    }
    if (isDraw) return <span className="text-slate-500">It's a Draw!</span>;
    return (
      <span className="flex items-center gap-2">
        Turn: <span className={currentPlayerProfile.colorClass}>{currentPlayerProfile.name}</span>
        <span className={`ml-2 text-[8px] font-black uppercase tracking-tighter px-2 py-0.5 rounded-full border ${logicMode === 'INFINITE' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20 animate-pulse' : 'bg-slate-500/10 text-slate-500 border-slate-500/20'}`}>
          {logicMode}
        </span>
      </span>
    );
  };

  // تحديد أي مربع سيختفي قريباً (للتأثير البصري)
  const expiringIndex = logicMode === 'INFINITE' 
    ? (xIsNext ? (p1Moves.length >= winLength ? p1Moves[0] : null) : (p2Moves.length >= winLength ? p2Moves[0] : null)) 
    : null;

  const handleSplashFinish = () => {
    setShowSplash(false);
    playSound('CLICK');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-500 font-sans text-slate-900 dark:text-slate-200 relative">
      {showSplash && <SplashStart onStart={handleSplashFinish} />}
      
      <SplashCursor />
      
      <GameResultModal 
        isOpen={isModalOpen}
        winResult={winResult}
        isDraw={isDraw}
        winnerProfile={winResult ? (winResult.winner === 'P1' ? currentTheme.p1 : currentTheme.p2) : undefined}
        onRestart={() => { playSound('CLICK'); resetGame(); }}
        onClose={() => { playSound('CLICK'); setIsModalOpen(false); }}
      />

      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

      {/* الهيدر العلوي */}
      <header className="fixed top-0 inset-x-0 h-20 z-40 bg-white/70 dark:bg-slate-950/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-slate-800/50 flex items-center px-6 md:px-12 justify-between">
        <button onClick={() => { playSound('CLICK'); setIsSettingsOpen(true); }} className="p-3 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 active:scale-90 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>

        <div className="flex flex-col items-center">
          <h1 className="text-2xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-slate-900 to-slate-500 dark:from-white dark:to-slate-500">XO WAR</h1>
          <div className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-500">
             {logicMode} • {playMode}
          </div>
        </div>

        <button 
           onClick={() => { playSound('CLICK'); setIsAboutOpen(true); }}
           className="p-3 bg-indigo-50 dark:bg-indigo-950 rounded-2xl flex items-center justify-center border border-indigo-100 dark:border-indigo-900 active:scale-90 transition-transform"
        >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
        </button>
      </header>

      {isSettingsOpen && <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setIsSettingsOpen(false)} />}

      {/* القائمة الجانبية للإعدادات */}
      <aside className={`fixed top-0 left-0 h-full w-80 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-700 z-[60] transform transition-transform duration-300 ${isSettingsOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex flex-col gap-6 h-full overflow-y-auto">
          <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-slate-700">
            <h2 className="text-xl font-black italic">CONFIG</h2>
            <button onClick={() => setIsSettingsOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="space-y-3">
             <label className="text-[10px] uppercase text-slate-500 font-black tracking-widest">Logic Mode</label>
             <div className="grid grid-cols-2 gap-2">
                <button 
                   onClick={() => { playSound('CLICK'); setLogicMode('INFINITE'); }}
                   className={`px-3 py-3 rounded-xl text-[10px] font-black border transition-all ${logicMode === 'INFINITE' ? 'bg-amber-500 text-white border-amber-400 shadow-lg' : 'bg-transparent border-gray-200 dark:border-slate-700 text-slate-400'}`}
                >
                  INFINITE
                </button>
                <button 
                   onClick={() => { playSound('CLICK'); setLogicMode('CLASSIC'); }}
                   className={`px-3 py-3 rounded-xl text-[10px] font-black border transition-all ${logicMode === 'CLASSIC' ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg' : 'bg-transparent border-gray-200 dark:border-slate-700 text-slate-400'}`}
                >
                  CLASSIC
                </button>
             </div>
          </div>

          <div className="space-y-3">
             <label className="text-[10px] uppercase text-slate-500 font-black tracking-widest">Opponent</label>
             <div className="grid grid-cols-2 gap-2">
                <button 
                   onClick={() => { playSound('CLICK'); setPlayMode('PVP'); }}
                   className={`px-3 py-3 rounded-xl text-[10px] font-black border transition-all ${playMode === 'PVP' ? 'bg-emerald-500 text-white border-emerald-400 shadow-lg' : 'bg-transparent border-gray-200 dark:border-slate-700 text-slate-400'}`}
                >
                  PVP (LOCAL)
                </button>
                <button 
                   onClick={() => { playSound('CLICK'); setPlayMode('PVE'); }}
                   className={`px-3 py-3 rounded-xl text-[10px] font-black border transition-all ${playMode === 'PVE' ? 'bg-blue-500 text-white border-blue-400 shadow-lg' : 'bg-transparent border-gray-200 dark:border-slate-700 text-slate-400'}`}
                >
                  VS CPU
                </button>
             </div>
          </div>

          {playMode === 'PVE' && (
            <div className="space-y-3 animate-fade-in">
              <label className="text-[10px] uppercase text-slate-500 font-black tracking-widest">Difficulty</label>
              <div className="grid grid-cols-3 gap-2">
                {['EASY', 'MEDIUM', 'HARD'].map((d) => (
                  <button key={d} onClick={() => { playSound('CLICK'); setDifficulty(d as Difficulty); }} className={`py-2 rounded-lg text-[9px] font-black border transition-all ${difficulty === d ? 'bg-slate-800 dark:bg-white text-white dark:text-slate-900' : 'border-gray-200 dark:border-slate-800 text-slate-400'}`}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <label className="text-[10px] uppercase text-slate-500 font-black tracking-widest">Grid Size</label>
            <div className="grid grid-cols-4 gap-2">
              {[3, 4, 5, 6].map((size) => (
                <button key={size} onClick={() => { playSound('CLICK'); setGridSize(size); }} className={`aspect-square flex items-center justify-center rounded-xl text-xs font-black border transition-all ${gridSize === size ? 'bg-slate-900 dark:bg-white border-slate-900 dark:border-white text-white dark:text-slate-900 shadow-lg' : 'bg-white dark:bg-slate-950 border-gray-200 dark:border-slate-800 text-slate-400 hover:border-slate-400'}`}>
                  {size}x
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] uppercase text-slate-500 font-black tracking-widest">Themes</label>
            <div className="grid grid-cols-1 gap-2">
              {Object.keys(THEMES).map((key) => {
                const themeP1Icon = THEMES[key].p1.Icon;
                const themeP2Icon = THEMES[key].p2.Icon;
                return (
                  <button key={key} onClick={() => { playSound('CLICK'); setCurrentThemeKey(key); }} className={`flex items-center gap-3 px-3 py-2 rounded-xl border transition-all ${currentThemeKey === key ? 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 shadow-md' : 'bg-transparent border-transparent hover:bg-gray-100 dark:hover:bg-slate-800/50'}`}>
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                        {React.createElement(themeP1Icon, { className: 'w-full h-full' })}
                      </div>
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                        {React.createElement(themeP2Icon, { className: 'w-full h-full' })}
                      </div>
                    </div>
                    <span className={`text-[11px] font-bold ${currentThemeKey === key ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>{THEMES[key].label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-gray-200 dark:border-slate-700">
             <button onClick={() => { playSound('CLICK'); setIsDarkMode(!isDarkMode); }} className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gray-100 dark:bg-slate-950 border border-gray-200 dark:border-slate-800">
                <span className="text-xs font-black uppercase tracking-widest">Dark Mode</span>
                <div className={`w-8 h-4 rounded-full relative transition-colors ${isDarkMode ? 'bg-indigo-500' : 'bg-gray-400'}`}>
                   <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${isDarkMode ? 'left-4.5' : 'left-0.5'}`} />
                </div>
             </button>
          </div>
        </div>
      </aside>

      {/* منطقة اللعبة الرئيسية */}
      <main className="min-h-screen flex flex-col items-center justify-center p-4 pt-28 pb-20">
        <div className="flex justify-center items-center gap-10 w-full mb-8">
            <div className={`flex flex-col items-center transition-all duration-500 ${xIsNext ? 'scale-110' : 'opacity-20 grayscale'}`}>
              <div className={`w-20 h-20 rounded-[2rem] border-2 ${currentTheme.p1.borderColorClass} mb-2 bg-white dark:bg-slate-800 flex items-center justify-center shadow-2xl overflow-hidden transform ${xIsNext ? 'rotate-6' : ''}`}>
                  {React.createElement(currentTheme.p1.Icon, { className: 'w-12 h-12' })}
              </div>
              <span className={`text-[10px] uppercase font-black tracking-widest ${currentTheme.p1.colorClass}`}>{currentTheme.p1.name}</span>
              {logicMode === 'INFINITE' && (
                <div className="flex gap-1.5 mt-2">
                  {Array.from({length: winLength}).map((_, idx) => (
                    <div key={idx} className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${p1Moves.length > idx ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="text-2xl font-black italic text-slate-300 dark:text-slate-800 select-none">VS</div>

            <div className={`flex flex-col items-center transition-all duration-500 ${!xIsNext ? 'scale-110' : 'opacity-20 grayscale'}`}>
              <div className={`w-20 h-20 rounded-[2rem] border-2 ${currentTheme.p2.borderColorClass} mb-2 bg-white dark:bg-slate-800 flex items-center justify-center shadow-2xl overflow-hidden transform ${!xIsNext ? '-rotate-6' : ''}`}>
                  {React.createElement(currentTheme.p2.Icon, { className: 'w-12 h-12' })}
              </div>
              <span className={`text-[10px] uppercase font-black tracking-widest ${currentTheme.p2.colorClass}`}>{currentTheme.p2.name}</span>
              {logicMode === 'INFINITE' && (
                <div className="flex gap-1.5 mt-2">
                  {Array.from({length: winLength}).map((_, idx) => (
                    <div key={idx} className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${p2Moves.length > idx ? 'bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
                  ))}
                </div>
              )}
            </div>
        </div>

        <Board 
          squares={squares} 
          onClick={(i) => handleMove(i, false)} 
          winResult={winResult} 
          theme={currentTheme} 
          gridSize={gridSize} 
          expiringIndex={expiringIndex} 
          activePlayer={currentPlayer}
        />

        {/* صندوق الحالة */}
        <div className="mt-10 bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl px-10 py-3.5 rounded-full shadow-lg border border-white/40 dark:border-slate-800/50 text-[11px] font-black text-center min-w-[260px] tracking-wide flex items-center justify-center gap-6">
          {getStatusMessage()}
          
          <button 
             onClick={() => { playSound('CLICK'); resetGame(); }} 
             title="Quick Restart"
             className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-gray-200 dark:border-slate-700 hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-500 transition-all active:rotate-180 duration-700 shadow-sm"
          >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" /></svg>
          </button>
        </div>
      </main>

      {/* تذييل الصفحة */}
      <footer className="absolute bottom-6 inset-x-0 flex flex-col items-center gap-2 opacity-40">
         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Powered by Mhd Hasan Al-Shaar</p>
         <div className="h-1 w-8 bg-indigo-500/50 rounded-full"></div>
      </footer>
    </div>
  );
};

export default App;
