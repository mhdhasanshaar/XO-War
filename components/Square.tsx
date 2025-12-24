import React from 'react';
import type { SquareValue, GameTheme, PlayerId } from '../constants.ts';

interface SquareProps {
  value: SquareValue;
  onClick: () => void;
  isWinningSquare: boolean;
  disabled: boolean;
  theme: GameTheme;
  gridSize: number;
  isExpiring?: boolean;
  activePlayer: PlayerId;
}

export const Square: React.FC<SquareProps> = ({ value, onClick, isWinningSquare, disabled, theme, gridSize, isExpiring, activePlayer }) => {
  
  const getIcon = () => {
    if (!value) return null;
    
    const playerProfile = value === 'P1' ? theme.p1 : theme.p2;
    const IconComponent = playerProfile.Icon;

    return (
      <IconComponent 
        className={`w-[80%] h-[80%] object-contain filter drop-shadow-lg select-none transition-all duration-500 ${isExpiring ? 'opacity-30 scale-90 blur-[1px] grayscale-[0.5]' : 'animate-bounce-short'}`}
      />
    );
  };

  // Dynamically derive border classes from the active player's theme profile
  const activeProfile = activePlayer === 'P1' ? theme.p1 : theme.p2;
  const colorToken = activeProfile.rawColor;
  
  // Construct dynamic tailwind classes for the square border
  const activeBorderClass = `border-${colorToken.replace('-500', '-400')}/30 dark:border-${colorToken}/20 hover:border-${colorToken}/60 dark:hover:border-${colorToken}/50`;

  return (
    <button
      className={`
        w-full aspect-square
        flex items-center justify-center
        border-2 rounded-xl transition-all duration-500
        ${
          isWinningSquare
            ? 'bg-emerald-100 dark:bg-emerald-900/60 border-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.5)] scale-105 z-10'
            : isExpiring 
              ? 'bg-amber-50/30 dark:bg-amber-900/10 border-amber-200/50 dark:border-amber-700/30'
              : `bg-white/80 dark:bg-slate-800/40 hover:bg-gray-50/50 dark:hover:bg-slate-800/60 ${activeBorderClass}`
        }
        ${disabled && !isExpiring ? 'cursor-default' : 'cursor-pointer'}
      `}
      onClick={onClick}
      disabled={disabled && !isExpiring}
    >
      {getIcon()}
    </button>
  );
};
