
export type PlayerId = 'P1' | 'P2';
export type SquareValue = PlayerId | null;

export interface WinResult {
  winner: PlayerId;
  line: number[];
}

export interface ThemeProfile {
  name: string;
  iconUrl: string;
  colorClass: string;
  borderColorClass: string;
  shadowColorClass: string;
  rawColor: string;
}

export interface GameTheme {
  id: string;
  label: string;
  p1: ThemeProfile;
  p2: ThemeProfile;
}

const BASE_URL = 'https://img.icons8.com/3d-fluency/188';

const CLASSIC_X_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='gradX' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23fb7185'/%3E%3Cstop offset='1' stop-color='%23e11d48'/%3E%3C/linearGradient%3E%3Cfilter id='shadowX' x='-50%25' y='-50%25' width='200%25' height='200%25'%3E%3CfeDropShadow dx='3' dy='5' stdDeviation='3' flood-opacity='0.3'/%3E%3C/filter%3E%3C/defs%3E%3Cpath d='M38 38 L90 90 M90 38 L38 90' stroke='url(%23gradX)' stroke-width='22' stroke-linecap='round' filter='url(%23shadowX)' /%3E%3C/svg%3E";
const CLASSIC_O_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='gradO' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%2322d3ee'/%3E%3Cstop offset='1' stop-color='%230891b2'/%3E%3C/linearGradient%3E%3Cfilter id='shadowO' x='-50%25' y='-50%25' width='200%25' height='200%25'%3E%3CfeDropShadow dx='3' dy='5' stdDeviation='3' flood-opacity='0.3'/%3E%3C/filter%3E%3C/defs%3E%3Ccircle cx='64' cy='64' r='34' stroke='url(%23gradO)' stroke-width='20' fill='none' filter='url(%23shadowO)' /%3E%3C/svg%3E";

export const THEMES: Record<string, GameTheme> = {
  CLASSIC: {
    id: 'classic',
    label: 'Classic 3D',
    p1: {
      name: 'Cross (X)',
      iconUrl: CLASSIC_X_SVG,
      colorClass: 'text-rose-500',
      borderColorClass: 'border-rose-500',
      shadowColorClass: 'shadow-rose-500/30',
      rawColor: 'rose-500'
    },
    p2: {
      name: 'Circle (O)',
      iconUrl: CLASSIC_O_SVG,
      colorClass: 'text-cyan-400',
      borderColorClass: 'border-cyan-500',
      shadowColorClass: 'shadow-cyan-500/30',
      rawColor: 'cyan-500'
    }
  },
  TECH: {
    id: 'tech',
    label: 'Tech Rivals',
    p1: {
      name: 'Mac OS',
      iconUrl: `${BASE_URL}/mac-os.png`,
      colorClass: 'text-gray-400',
      borderColorClass: 'border-gray-400',
      shadowColorClass: 'shadow-gray-400/30',
      rawColor: 'gray-400'
    },
    p2: {
      name: 'Android',
      iconUrl: `${BASE_URL}/android-os.png`,
      colorClass: 'text-emerald-400',
      borderColorClass: 'border-emerald-500',
      shadowColorClass: 'shadow-emerald-500/30',
      rawColor: 'emerald-500'
    }
  },
  DESIGN: {
    id: 'design',
    label: 'Creatives',
    p1: {
      name: 'Palette',
      iconUrl: `${BASE_URL}/artist-palette.png`,
      colorClass: 'text-pink-400',
      borderColorClass: 'border-pink-500',
      shadowColorClass: 'shadow-pink-500/30',
      rawColor: 'pink-500'
    },
    p2: {
      name: 'Pencil',
      iconUrl: `${BASE_URL}/pencil.png`,
      colorClass: 'text-amber-400',
      borderColorClass: 'border-amber-500',
      shadowColorClass: 'shadow-amber-500/30',
      rawColor: 'amber-500'
    }
  },
  VIDEO: {
    id: 'video',
    label: 'Filmmakers',
    p1: {
      name: 'Cinema',
      iconUrl: `${BASE_URL}/cinema-camera.png`,
      colorClass: 'text-indigo-400',
      borderColorClass: 'border-indigo-500',
      shadowColorClass: 'shadow-indigo-500/30',
      rawColor: 'indigo-500'
    },
    p2: {
      name: 'Action',
      iconUrl: `${BASE_URL}/movie-clapper.png`,
      colorClass: 'text-violet-400',
      borderColorClass: 'border-violet-500',
      shadowColorClass: 'shadow-violet-500/30',
      rawColor: 'violet-500'
    }
  },
  THREED: {
    id: '3d',
    label: 'Shapes',
    p1: {
      name: 'Diamond',
      iconUrl: `${BASE_URL}/diamond.png`,
      colorClass: 'text-blue-300',
      borderColorClass: 'border-blue-400',
      shadowColorClass: 'shadow-blue-400/30',
      rawColor: 'blue-400'
    },
    p2: {
      name: 'Fire',
      iconUrl: `${BASE_URL}/fire.png`,
      colorClass: 'text-orange-500',
      borderColorClass: 'border-orange-500',
      shadowColorClass: 'shadow-orange-500/30',
      rawColor: 'orange-500'
    }
  }
};

export const SOUNDS = {
  // Enhanced Crisp Sound Effects
  MOVE: 'https://assets.mixkit.co/sfx/preview/mixkit-modern-technology-select-3124.mp3', // Sharp click
  WIN: 'https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3', // Magical win
  DRAW: 'https://assets.mixkit.co/sfx/preview/mixkit-negative-answer-lose-2032.mp3', // Soft fail
  CLICK: 'https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3', // UI Interaction
};
