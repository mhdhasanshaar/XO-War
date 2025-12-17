
import React from 'react';
import { Square } from './Square.tsx';
import type { SquareValue, WinResult, GameTheme, PlayerId } from '../constants.ts';

interface BoardProps {
  squares: SquareValue[];
  onClick: (i: number) => void;
  winResult: WinResult | null;
  theme: GameTheme;
  gridSize: number;
  expiringIndex?: number | null;
  activePlayer: PlayerId;
}

export const Board: React.FC<BoardProps> = ({ 
  squares, 
  onClick, 
  winResult, 
  theme, 
  gridSize, 
  expiringIndex,
  activePlayer 
}) => {
  const activeProfile = activePlayer === 'P1' ? theme.p1 : theme.p2;
  
  const renderSquare = (i: number) => {
    const isWinningSquare = winResult?.line.includes(i) ?? false;
    const disabled = squares[i] !== null || winResult !== null;
    const isExpiring = expiringIndex === i;

    return (
      <Square
        key={i}
        value={squares[i]}
        onClick={() => onClick(i)}
        isWinningSquare={isWinningSquare}
        disabled={disabled}
        theme={theme}
        gridSize={gridSize}
        isExpiring={isExpiring}
      />
    );
  };

  // Increased glow intensity (higher opacity and spread)
  const glowClass = activePlayer === 'P1' 
    ? 'shadow-[0_0_50px_-5px_rgba(244,63,94,0.5)] border-rose-500/30' 
    : 'shadow-[0_0_50px_-5px_rgba(34,211,238,0.5)] border-cyan-500/30';

  return (
    <div className="w-full max-w-[90vw] md:max-w-[480px] mx-auto transition-all duration-700">
      <div 
        className={`grid gap-2 bg-white/40 dark:bg-slate-900/60 p-3 md:p-4 rounded-[2rem] border backdrop-blur-md transition-all duration-500 ease-in-out ${glowClass}`}
        style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
      >
        {squares.map((_, i) => renderSquare(i))}
      </div>
    </div>
  );
};
