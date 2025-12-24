import React from 'react';

export type PlayerId = 'P1' | 'P2';
export type SquareValue = PlayerId | null;

export interface WinResult {
  winner: PlayerId;
  line: number[];
}

export interface ThemeProfile {
  name: string;
  Icon: React.FC<{ className?: string }>;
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

// --- High Quality 3D-Style SVG Components ---
// Converted to React.createElement to fix compilation errors in .ts files

const SvgWrapper: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => 
  React.createElement('svg', { 
    viewBox: "0 0 128 128", 
    className: className, 
    xmlns: "http://www.w3.org/2000/svg" 
  }, children);

const h = React.createElement;

export const Icons = {
  X: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('defs', null,
        h('linearGradient', { id: "gradX", x1: "0", y1: "0", x2: "1", y2: "1" },
          h('stop', { offset: "0%", stopColor: "#fb7185" }),
          h('stop', { offset: "100%", stopColor: "#e11d48" })
        ),
        h('filter', { id: "shadowX", x: "-20%", y: "-20%", width: "140%", height: "140%" },
          h('feDropShadow', { dx: "4", dy: "6", stdDeviation: "4", floodOpacity: "0.4" })
        )
      ),
      h('path', { d: "M30 30 L98 98 M98 30 L30 98", stroke: "url(#gradX)", strokeWidth: "20", strokeLinecap: "round", filter: "url(#shadowX)" })
    ),
  O: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('defs', null,
        h('linearGradient', { id: "gradO", x1: "0", y1: "0", x2: "1", y2: "1" },
          h('stop', { offset: "0%", stopColor: "#22d3ee" }),
          h('stop', { offset: "100%", stopColor: "#0891b2" })
        ),
        h('filter', { id: "shadowO", x: "-20%", y: "-20%", width: "140%", height: "140%" },
          h('feDropShadow', { dx: "4", dy: "6", stdDeviation: "4", floodOpacity: "0.4" })
        )
      ),
      h('circle', { cx: "64", cy: "64", r: "38", stroke: "url(#gradO)", strokeWidth: "18", fill: "none", filter: "url(#shadowO)" })
    ),
  Apple: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('defs', null,
        h('linearGradient', { id: "gradApple", x1: "0", y1: "0", x2: "0", y2: "1" },
          h('stop', { offset: "0%", stopColor: "#94a3b8" }),
          h('stop', { offset: "100%", stopColor: "#475569" })
        )
      ),
      h('path', { fill: "url(#gradApple)", d: "M84.4,43.3c-4.5,0-8.9,2.7-11.2,2.7c-2.3,0-5.8-2.3-9.5-2.2c-4.8,0.1-9.3,2.8-11.8,7.1c-5,8.7-1.3,21.5,3.5,28.5 c2.4,3.4,5.2,7.2,8.8,7.1c3.5-0.1,4.8-2.2,9.1-2.2c4.2,0,5.4,2.2,9.1,2.1c3.7-0.1,6.1-3.4,8.5-6.9c2.8-4,3.9-7.9,4-8.1 c-0.1,0-7.7-2.9-7.8-11.6c-0.1-7.3,6-10.8,6.3-10.9C90.2,51.3,83.2,43.5,84.4,43.3z M71.8,40.1c1.9-2.3,3.2-5.5,2.8-8.7 c-2.8,0.1-6.1,1.9-8.1,4.2c-1.8,2.1-3.4,5.4-3,8.4C66.5,44.2,69.8,42.5,71.8,40.1z" })
    ),
  Android: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('defs', null,
        h('linearGradient', { id: "gradAndroid", x1: "0", y1: "0", x2: "0", y2: "1" },
          h('stop', { offset: "0%", stopColor: "#a3e635" }),
          h('stop', { offset: "100%", stopColor: "#65a30d" })
        )
      ),
      h('path', { fill: "url(#gradAndroid)", d: "M90,60H38c-3.3,0-6,2.7-6,6v24c0,3.3,2.7,6,6,6h52c3.3,0,6-2.7,6-6V66C96,62.7,93.3,60,90,60z M50,85c-2.8,0-5-2.2-5-5s2.2-5,5-5s5,2.2,5,5S52.8,85,50,85z M78,85c-2.8,0-5-2.2-5-5s2.2-5,5-5s5,2.2,5,5S80.8,85,78,85z M64,30c-11.6,0-21,9.4-21,21h42C85,39.4,75.6,30,64,30z M44,35l-5-8l-2,1l5,8L44,35z M84,35l5-8l2,1l-5,8L84,35z" })
    ),
  Pencil: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('defs', null,
        h('linearGradient', { id: "gradPencil", x1: "0", y1: "0", x2: "1", y2: "0" },
          h('stop', { offset: "0%", stopColor: "#fcd34d" }),
          h('stop', { offset: "100%", stopColor: "#d97706" })
        )
      ),
      h('path', { fill: "url(#gradPencil)", d: "M40,20 L88,20 L88,80 L64,110 L40,80 Z" }),
      h('rect', { x: "40", y: "20", width: "48", height: "15", fill: "#f472b6" }),
      h('path', { d: "M64,110 L55,98 L73,98 Z", fill: "#1f2937" })
    ),
  Eraser: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('defs', null,
        h('linearGradient', { id: "gradEraser", x1: "0", y1: "0", x2: "1", y2: "1" },
          h('stop', { offset: "0%", stopColor: "#f472b6" }),
          h('stop', { offset: "100%", stopColor: "#db2777" })
        )
      ),
      h('rect', { x: "25", y: "40", width: "78", height: "48", rx: "8", fill: "url(#gradEraser)", transform: "rotate(-15 64 64)" }),
      h('rect', { x: "25", y: "40", width: "30", height: "48", fill: "#ffffff", fillOpacity: "0.3", transform: "rotate(-15 64 64)" })
    ),
  Fire: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('defs', null,
        h('linearGradient', { id: "gradFire", x1: "0", y1: "1", x2: "0", y2: "0" },
          h('stop', { offset: "0%", stopColor: "#f97316" }),
          h('stop', { offset: "100%", stopColor: "#fde047" })
        )
      ),
      h('path', { fill: "url(#gradFire)", d: "M64,110c-19.3,0-35-15.7-35-35c0-10.3,4.4-19.6,11.5-26c0,0,5.5,15,13.5,15c5,0,5-10,5-20c0-15,15-24,15-24s-5,10-5,20 c0,15,20,20,20,40C89,99.3,77.8,110,64,110z" })
    ),
  Ice: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('defs', null,
        h('linearGradient', { id: "gradIce", x1: "0", y1: "0", x2: "1", y2: "1" },
          h('stop', { offset: "0%", stopColor: "#7dd3fc" }),
          h('stop', { offset: "100%", stopColor: "#0284c7" })
        )
      ),
      h('path', { fill: "url(#gradIce)", d: "M64,20 L94,50 L94,80 L64,110 L34,80 L34,50 Z" }),
      h('path', { d: "M64,20 L64,110 M34,50 L94,80 M94,50 L34,80", stroke: "#ffffff", strokeWidth: "2", strokeOpacity: "0.4" })
    ),
  Trophy: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('defs', null,
        h('linearGradient', { id: "gradTrophy", x1: "0", y1: "0", x2: "0", y2: "1" },
          h('stop', { offset: "0%", stopColor: "#fbbf24" }),
          h('stop', { offset: "100%", stopColor: "#d97706" })
        )
      ),
      h('path', { fill: "url(#gradTrophy)", d: "M40,30 h48 v30 c0,13.2-10.8,24-24,24 s-24-10.8-24-24 V30z" }),
      h('path', { fill: "url(#gradTrophy)", d: "M64,84 v16 M50,100 h28", stroke: "url(#gradTrophy)", strokeWidth: "6", strokeLinecap: "round" }),
      h('path', { d: "M40,35 h-8 c-4.4,0-8,3.6-8,8 v8 c0,4.4,3.6,8,8,8 h8", stroke: "#f59e0b", strokeWidth: "4", fill: "none" }),
      h('path', { d: "M88,35 h8 c4.4,0,8,3.6,8,8 v8 c0,4.4-3.6,8-8,8 h-8", stroke: "#f59e0b", strokeWidth: "4", fill: "none" })
    ),
  Infinity: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('path', { d: "M30,64 c0,-15 15,-15 24,0 c9,15 24,15 24,0 c0,-15 -15,-15 -24,0 c-9,15 -24,15 -24,0", stroke: "#6366f1", strokeWidth: "12", fill: "none", strokeLinecap: "round" })
    ),
  Bot: ({ className }: { className?: string }) => 
    h(SvgWrapper, { className },
      h('rect', { x: "34", y: "44", width: "60", height: "50", rx: "6", fill: "#4f46e5" }),
      h('circle', { cx: "50", cy: "64", r: "6", fill: "#fff" }),
      h('circle', { cx: "78", cy: "64", r: "6", fill: "#fff" }),
      h('path', { d: "M54,80 h20", stroke: "#fff", strokeWidth: "4", strokeLinecap: "round" }),
      h('path', { d: "M64,44 v-10 M58,34 h12", stroke: "#4f46e5", strokeWidth: "4", strokeLinecap: "round" })
    )
};

export const THEMES: Record<string, GameTheme> = {
  CLASSIC: {
    id: 'classic',
    label: 'Classic 3D',
    p1: {
      name: 'Cross (X)',
      Icon: Icons.X,
      colorClass: 'text-rose-500',
      borderColorClass: 'border-rose-500',
      shadowColorClass: 'shadow-rose-500/30',
      rawColor: 'rose-500'
    },
    p2: {
      name: 'Circle (O)',
      Icon: Icons.O,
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
      name: 'Apple',
      Icon: Icons.Apple,
      colorClass: 'text-gray-400',
      borderColorClass: 'border-gray-400',
      shadowColorClass: 'shadow-gray-400/30',
      rawColor: 'gray-400'
    },
    p2: {
      name: 'Android',
      Icon: Icons.Android,
      colorClass: 'text-emerald-400',
      borderColorClass: 'border-emerald-500',
      shadowColorClass: 'shadow-emerald-500/30',
      rawColor: 'emerald-500'
    }
  },
  SCHOOL: {
    id: 'school',
    label: 'School Gear',
    p1: {
      name: 'Pencil',
      Icon: Icons.Pencil,
      colorClass: 'text-amber-500',
      borderColorClass: 'border-amber-500',
      shadowColorClass: 'shadow-amber-500/30',
      rawColor: 'amber-500'
    },
    p2: {
      name: 'Eraser',
      Icon: Icons.Eraser,
      colorClass: 'text-pink-400',
      borderColorClass: 'border-pink-500',
      shadowColorClass: 'shadow-pink-500/30',
      rawColor: 'pink-500'
    }
  },
  NATURE: {
    id: 'nature',
    label: 'Elements',
    p1: {
      name: 'Fire',
      Icon: Icons.Fire,
      colorClass: 'text-orange-500',
      borderColorClass: 'border-orange-500',
      shadowColorClass: 'shadow-orange-500/30',
      rawColor: 'orange-500'
    },
    p2: {
      name: 'Ice',
      Icon: Icons.Ice,
      colorClass: 'text-sky-400',
      borderColorClass: 'border-sky-500',
      shadowColorClass: 'shadow-sky-500/30',
      rawColor: 'sky-500'
    }
  }
};

export const SOUNDS = {
  MOVE: 'https://assets.mixkit.co/sfx/preview/mixkit-modern-technology-select-3124.mp3', 
  WIN: 'https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3', 
  DRAW: 'https://assets.mixkit.co/sfx/preview/mixkit-negative-answer-lose-2032.mp3', 
  CLICK: 'https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3', 
};
