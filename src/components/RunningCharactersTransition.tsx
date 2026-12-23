import React, { useEffect } from 'react';
import { audioEngine } from '../lib/audioEngine';
import type { Language } from '../types';

interface RunningCharactersTransitionProps {
  active: boolean;
  eraId: 'asal' | 'kuno' | 'klasik' | 'moden' | 'asing';
  eraTitle: string;
  lang: Language;
  onFinish: () => void;
}

const ERA_STYLES: Record<
  'asal' | 'kuno' | 'klasik' | 'moden' | 'asing',
  { robe: string; sash: string; headwear: string; prop: 'scroll' | 'spear' | 'book' | 'banner' }[]
> = {
  asal: [
    { robe: '#1E5B7A', sash: '#D4AF37', headwear: '#8C6239', prop: 'spear' },
    { robe: '#2A7B6F', sash: '#E8D5B5', headwear: '#6F4E2E', prop: 'banner' },
    { robe: '#163C72', sash: '#C8A238', headwear: '#7B542F', prop: 'spear' },
  ],
  kuno: [
    { robe: '#7A2E3A', sash: '#D4AF37', headwear: '#C8A238', prop: 'scroll' },
    { robe: '#1B4978', sash: '#E8C55A', headwear: '#B88E28', prop: 'banner' },
    { robe: '#2C5E4F', sash: '#E6D6B8', headwear: '#A47E28', prop: 'scroll' },
  ],
  klasik: [
    { robe: '#123261', sash: '#E0BF5A', headwear: '#0E2448', prop: 'scroll' },
    { robe: '#225A9C', sash: '#D4AF37', headwear: '#1A4785', prop: 'banner' },
    { robe: '#8B3A2B', sash: '#E0BF5A', headwear: '#5A2118', prop: 'book' },
  ],
  moden: [
    { robe: '#1A4785', sash: '#FFFFFF', headwear: '#0B1D3A', prop: 'book' },
    { robe: '#3B82B8', sash: '#F2F8FC', headwear: '#123261', prop: 'book' },
    { robe: '#0E2B5C', sash: '#D4AF37', headwear: '#E6F2FA', prop: 'book' },
  ],
  asing: [
    { robe: '#1D4D7B', sash: '#E0BF5A', headwear: '#8A5A2B', prop: 'scroll' },
    { robe: '#2A6A6E', sash: '#F3D999', headwear: '#163C72', prop: 'book' },
    { robe: '#61412D', sash: '#D4AF37', headwear: '#0B1D3A', prop: 'banner' },
  ],
};

const RunnerFigure: React.FC<{
  robe: string;
  sash: string;
  headwear: string;
  prop: 'scroll' | 'spear' | 'book' | 'banner';
  delay: number;
}> = ({ robe, sash, headwear, prop, delay }) => (
  <div
    className="relative flex flex-col items-center animate-stride-bob"
    style={{ animationDelay: `${delay}s` }}
  >
    <svg width="88" height="128" viewBox="0 0 88 128" fill="none">
      {/* Head */}
      <circle cx="44" cy="24" r="11" fill="#D4A373" />
      {/* Traditional Tengkolok / Headwear */}
      <path d="M31 20 C34 9, 52 8, 56 18 L52 22 L34 22 Z" fill={headwear} />
      <path d="M40 12 L46 4 L52 14 Z" fill={headwear} />
      {/* Back Arm */}
      <path d="M42 42 L60 56" stroke={robe} strokeWidth="7" strokeLinecap="round" />
      {/* Torso (Baju Melayu / Tunic) */}
      <path d="M32 36 H54 L58 76 H28 Z" fill={robe} />
      {/* Songket Samping / Sash */}
      <path d="M30 62 H56 L58 84 H28 Z" fill={sash} opacity="0.92" />
      {/* Front Arm carrying prop */}
      <path d="M38 42 L18 52" stroke={robe} strokeWidth="7" strokeLinecap="round" />
      {prop === 'scroll' && (
        <rect x="8" y="42" width="16" height="8" rx="3" fill="#F5E6C8" stroke="#8C6239" strokeWidth="1.5" />
      )}
      {prop === 'book' && (
        <rect x="8" y="40" width="14" height="18" rx="2" fill="#163C72" stroke="#D4AF37" strokeWidth="1.5" />
      )}
      {prop === 'spear' && (
        <g>
          <line x1="14" y1="16" x2="22" y2="86" stroke="#6D4E32" strokeWidth="3" />
          <polygon points="13,6 10,18 18,18" fill="#CBD5E1" />
        </g>
      )}
      {prop === 'banner' && (
        <g>
          <line x1="18" y1="10" x2="18" y2="84" stroke="#6D4E32" strokeWidth="3" />
          <path d="M18 12 H44 L38 24 L44 36 H18 Z" fill="#D4AF37" />
        </g>
      )}
      {/* Legs running */}
      <g className="animate-leg-a" style={{ transformOrigin: '38px 78px' }}>
        <path d="M38 78 L26 104 L20 118" stroke="#0B1D3A" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="animate-leg-b" style={{ transformOrigin: '48px 78px' }}>
        <path d="M48 78 L58 102 L68 112" stroke="#1E3A5F" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  </div>
);

export const RunningCharactersTransition: React.FC<RunningCharactersTransitionProps> = ({
  active,
  eraId,
  eraTitle,
  lang,
  onFinish,
}) => {
  useEffect(() => {
    if (!active) return;
    audioEngine.playRunningFootsteps();
    audioEngine.playCloudWhoosh();
    const timer = window.setTimeout(() => {
      onFinish();
    }, 2150);
    return () => clearTimeout(timer);
  }, [active, onFinish]);

  if (!active) return null;

  const group = ERA_STYLES[eraId] || ERA_STYLES.kuno;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden bg-gradient-to-b from-[#0B1D3A]/65 via-[#163C72]/55 to-[#0B1D3A]/75">
      {/* Golden horizon streak */}
      <div className="absolute inset-x-0 bottom-24 h-1 bg-gradient-to-r from-transparent via-[#E0BF5A] to-transparent opacity-80" />
      <div className="absolute inset-x-0 top-1/3 text-center">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E0BF5A]">
          {lang === 'en' ? 'Stepping Into Next Era' : 'Merentasi Zaman Sejarah'}
        </p>
        <h3 className="mt-1 font-display text-3xl font-bold text-white md:text-5xl drop-shadow-md">
          {eraTitle}
        </h3>
      </div>

      {/* Group of historical characters running RIGHT -> LEFT */}
      <div className="animate-run-rtl absolute bottom-16 left-0 flex items-end gap-8 md:gap-14">
        {group.map((char, idx) => (
          <RunnerFigure
            key={idx}
            robe={char.robe}
            sash={char.sash}
            headwear={char.headwear}
            prop={char.prop}
            delay={idx * 0.08}
          />
        ))}
        {/* Trailing dust/cloud puffs */}
        <div className="mb-4 flex gap-3 opacity-70">
          <span className="h-8 w-8 rounded-full bg-white/70" />
          <span className="h-6 w-6 rounded-full bg-[#E6F2FA]/70 mt-2" />
          <span className="h-10 w-10 rounded-full bg-white/50 -mt-1" />
        </div>
      </div>
    </div>
  );
};
