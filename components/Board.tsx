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
        activePlayer={activePlayer}
      />
    );
  };

  // Higher visibility glow for the active player, derived from the active player's theme profile
  const activeProfile = activePlayer === 'P1' ? theme.p1 : theme.p2;
  const colorToken = activeProfile.rawColor;
  
  // Map tailwind color tokens to RGBA roughly for the shadow effect
  const glowColorMap: Record<string, string> = {
    'rose-500': 'rgba(244,63,94,0.6)',
    'cyan-500': 'rgba(34,211,238,0.6)',
    'gray-400': 'rgba(156,163,175,0.6)',
    'emerald-500': 'rgba(16,185,129,0.6)',
    'pink-500': 'rgba(236,72,153,0.6)',
    'amber-500': 'rgba(245,158,11,0.6)',
    'indigo-500': 'rgba(99,102,241,0.6)',
    'violet-500': 'rgba(139,92,246,0.6)',
    'blue-400': 'rgba(96,165,250,0.6)',
    'orange-500': 'rgba(249,115,22,0.6)',
  };

  const shadowColor = glowColorMap[colorToken] || 'rgba(99,102,241,0.6)';
  const glowStyle = { boxShadow: `0 0 60px -10px ${shadowColor}` };
  const borderColorClass = `border-${colorToken}/40 bg-${colorToken.split('-')[0]}-500/[0.03]`;

  return (
    <div className="w-full max-w-[90vw] md:max-w-[480px] mx-auto transition-all duration-700">
      <div 
        className={`grid gap-2 p-3 md:p-4 rounded-[2rem] border backdrop-blur-md transition-all duration-500 ease-in-out ${borderColorClass}`}
        style={{ 
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          ...glowStyle
        }}
      >
        {squares.map((_, i) => renderSquare(i))}
      </div>
    </div>
  );
};