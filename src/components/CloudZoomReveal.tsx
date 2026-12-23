import React, { useEffect, useState } from 'react';
import { FastForward } from 'lucide-react';
import { audioEngine } from '../lib/audioEngine';
import type { Language } from '../types';

interface CloudZoomRevealProps {
  title: string;
  subtitle: string;
  chapterLabel: string;
  lang: Language;
  triggerKey: string;
  onComplete?: () => void;
}

export const CloudZoomReveal: React.FC<CloudZoomRevealProps> = ({
  title,
  subtitle,
  chapterLabel,
  lang,
  triggerKey,
  onComplete,
}) => {
  const [visible, setVisible] = useState(true);
  const [parting, setParting] = useState(false);

  useEffect(() => {
    setVisible(true);
    setParting(false);

    const soundTimer = window.setTimeout(() => {
      audioEngine.playCloudWhoosh();
    }, 80);

    const partTimer = window.setTimeout(() => {
      setParting(true);
    }, 260);

    const doneTimer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1850);

    return () => {
      clearTimeout(soundTimer);
      clearTimeout(partTimer);
      clearTimeout(doneTimer);
    };
  }, [triggerKey]);

  if (!visible) return null;

  const handleSkip = () => {
    audioEngine.playClick();
    setVisible(false);
    onComplete?.();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        parting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      style={{
        background: parting
          ? 'rgba(11, 29, 58, 0)'
          : 'linear-gradient(180deg, #0E2B5C 0%, #2463A6 55%, #8CC4E8 100%)',
        transition: 'background 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Left Cloud Bank */}
      <svg
        viewBox="0 0 900 900"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-y-0 left-0 h-full w-[64vw] ${
          parting ? 'animate-cloud-part-left' : ''
        }`}
      >
        <defs>
          <linearGradient id="cloudGradL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#E6F2FA" />
            <stop offset="100%" stopColor="#B8D8EE" />
          </linearGradient>
        </defs>
        <path
          d="M-80 0 H620 C700 100 720 220 650 320 C750 380 790 520 710 640 C780 730 740 860 610 920 H-80 Z"
          fill="url(#cloudGradL)"
        />
        <circle cx="520" cy="240" r="190" fill="#FFFFFF" opacity="0.92" />
        <circle cx="570" cy="520" r="220" fill="#F2F8FD" opacity="0.95" />
        <circle cx="480" cy="760" r="185" fill="#E3F0FA" opacity="0.9" />
      </svg>

      {/* Right Cloud Bank */}
      <svg
        viewBox="0 0 900 900"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-y-0 right-0 h-full w-[64vw] ${
          parting ? 'animate-cloud-part-right' : ''
        }`}
      >
        <defs>
          <linearGradient id="cloudGradR" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#E5F2FC" />
            <stop offset="100%" stopColor="#B2D5EE" />
          </linearGradient>
        </defs>
        <path
          d="M980 0 H280 C200 120 180 260 250 350 C140 430 130 590 230 690 C170 780 210 880 340 920 H980 Z"
          fill="url(#cloudGradR)"
        />
        <circle cx="380" cy="220" r="195" fill="#FFFFFF" opacity="0.92" />
        <circle cx="320" cy="500" r="225" fill="#F4FAFE" opacity="0.96" />
        <circle cx="410" cy="780" r="190" fill="#DFEEF9" opacity="0.9" />
      </svg>

      {/* Cinematic center typography reveal */}
      <div
        className={`relative z-10 px-6 text-center transition-all duration-700 ${
          parting ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
        style={{
          opacity: parting ? 0 : 1,
          transitionDelay: parting ? '0.65s' : '0s',
        }}
      >
        <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8A238] drop-shadow-sm">
          {chapterLabel}
        </p>
        <h2 className="mt-2 font-display text-4xl font-bold text-[#0B1D3A] md:text-6xl drop-shadow-[0_2px_12px_rgba(255,255,255,0.95)]">
          {title}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm font-medium text-[#1A4785] md:text-base drop-shadow-[0_1px_6px_rgba(255,255,255,0.95)]">
          {subtitle}
        </p>
      </div>

      {/* Skip button */}
      <button
        type="button"
        onClick={handleSkip}
        className="pointer-events-auto fixed right-6 bottom-6 z-[60] flex items-center gap-2 rounded-full bg-[#0B1D3A]/90 px-4 py-2 text-xs font-medium text-white shadow-lg transition hover:bg-[#1A4785]"
      >
        <FastForward className="h-3.5 w-3.5" />
        <span>{lang === 'en' ? 'Skip Intro' : 'Langkau Intro'}</span>
      </button>
    </div>
  );
};
