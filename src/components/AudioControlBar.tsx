import React, { useEffect, useState } from 'react';
import { Music, Volume2, VolumeX, Mic, MicOff, RotateCcw, Sparkles } from 'lucide-react';
import { audioEngine } from '../lib/audioEngine';
import type { Language } from '../types';

interface AudioControlBarProps {
  lang: Language;
  currentNarration: string;
}

export const AudioControlBar: React.FC<AudioControlBarProps> = ({
  lang,
  currentNarration,
}) => {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    return audioEngine.onStateChange(() => forceUpdate((n) => n + 1));
  }, []);

  return (
    <div className="fixed bottom-3 left-1/2 z-40 flex max-w-[96vw] -translate-x-1/2 items-center gap-2 rounded-full border border-[#8CC4E8]/50 bg-[#0B1D3A]/95 px-3 py-1.5 text-white shadow-xl">
      {!audioEngine.unlocked ? (
        <button
          type="button"
          onClick={() => {
            audioEngine.unlock();
            audioEngine.speak(currentNarration, lang);
          }}
          className="flex items-center gap-2 whitespace-nowrap rounded-full bg-[#C8A238] px-3.5 py-1.5 text-xs font-semibold text-[#0B1D3A] transition hover:bg-[#E0BF5A]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{lang === 'en' ? 'Enable Sound & Narration' : 'Aktifkan Bunyi & Narasi'}</span>
        </button>
      ) : (
        <>
          <button
            type="button"
            onClick={() => audioEngine.toggleBgm()}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs transition ${
              audioEngine.bgmEnabled ? 'bg-[#1A4785] text-[#E0BF5A]' : 'text-white/55 hover:text-white'
            }`}
            title={lang === 'en' ? 'Background Music' : 'Muzik Latar'}
          >
            <Music className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{lang === 'en' ? 'Ambience' : 'Muzik'}</span>
          </button>

          <button
            type="button"
            onClick={() => audioEngine.toggleSfx()}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs transition ${
              audioEngine.sfxEnabled ? 'bg-[#1A4785] text-[#8CC4E8]' : 'text-white/55 hover:text-white'
            }`}
            title={lang === 'en' ? 'Sound Effects' : 'Kesan Bunyi'}
          >
            {audioEngine.sfxEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">SFX</span>
          </button>

          <button
            type="button"
            onClick={() => audioEngine.toggleNarration()}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs transition ${
              audioEngine.narrationEnabled ? 'bg-[#1A4785] text-white' : 'text-white/55 hover:text-white'
            }`}
            title={lang === 'en' ? 'Voice Narration' : 'Narasi Cikgu'}
          >
            {audioEngine.narrationEnabled ? (
              <Mic className="h-3.5 w-3.5" />
            ) : (
              <MicOff className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{lang === 'en' ? 'Voice' : 'Suara'}</span>
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={audioEngine.volume}
            onChange={(e) => audioEngine.setVolume(parseFloat(e.target.value))}
            aria-label={lang === 'en' ? 'Volume' : 'Laras suara'}
            className="h-1 w-16 cursor-pointer accent-[#E0BF5A] sm:w-20"
          />

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              audioEngine.speak(currentNarration, lang);
            }}
            className="flex items-center gap-1 whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1 text-xs text-[#E6F2FA] transition hover:bg-white/20"
            title={lang === 'en' ? 'Replay Narration' : 'Ulang Narasi'}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{lang === 'en' ? 'Replay' : 'Ulang'}</span>
          </button>
        </>
      )}
    </div>
  );
};
