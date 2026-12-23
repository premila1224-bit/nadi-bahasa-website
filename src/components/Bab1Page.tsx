import React, { useState } from 'react';
import { Volume2, Compass, ScrollText, ArrowRight } from 'lucide-react';
import { BAB1_ERAS, type Bab1Era } from '../data/syllabus';
import { audioEngine } from '../lib/audioEngine';
import type { Language } from '../types';
import { CikguSaraAvatar } from './CikguSaraAssistant';
import { HeritageAtmosphere } from './HeritageAtmosphere';
import { RunningCharactersTransition } from './RunningCharactersTransition';

interface Bab1PageProps {
  lang: Language;
  onOpenQuiz: (chapter: 1 | 2 | 3 | 4) => void;
  onNarrationChange: (text: string) => void;
}

export const Bab1Page: React.FC<Bab1PageProps> = ({ lang, onOpenQuiz, onNarrationChange }) => {
  const [activeIndex, setActiveIndex] = useState(1); // Start on BM Kuno or Asal
  const [transitionEra, setTransitionEra] = useState<Bab1Era | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const era = BAB1_ERAS[activeIndex];

  const handleSelectEra = (targetIdx: number) => {
    if (targetIdx === activeIndex) return;
    audioEngine.playClick();
    const target = BAB1_ERAS[targetIdx];
    setTransitionEra(target);
    // Swap scene mid-run so the environment transforms as characters sprint across
    window.setTimeout(() => {
      setActiveIndex(targetIdx);
      onNarrationChange(target.narration[lang]);
      audioEngine.playStoneSlide();
    }, 980);
  };

  const handleSpeak = () => {
    audioEngine.playClick();
    setIsSpeaking(true);
    audioEngine.speak(era.narration[lang], lang);
    window.setTimeout(() => setIsSpeaking(false), 4500);
  };

  return (
    <div className="space-y-8 pb-24">
      <RunningCharactersTransition
        active={Boolean(transitionEra)}
        eraId={transitionEra?.id ?? 'kuno'}
        eraTitle={transitionEra?.title[lang] ?? ''}
        lang={lang}
        onFinish={() => setTransitionEra(null)}
      />

      {/* Era timeline selector */}
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D0E2F0] pb-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#3B82B8]">
              {lang === 'en' ? 'Chapter 1 · Living Historical Documentary' : 'Bab 1 · Dokumentari Sejarah Hidup'}
            </p>
            <h1 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
              {lang === 'en'
                ? 'History & Development of Bahasa Melayu'
                : 'Sejarah dan Perkembangan Bahasa Melayu'}
            </h1>
          </div>
          <p className="text-xs text-[#3B648E]">
            {lang === 'en'
              ? 'Select an era to watch the characters cross time →'
              : 'Pilih zaman untuk melihat peralihan watak merentasi masa →'}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {BAB1_ERAS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectEra(idx)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition ${
                idx === activeIndex
                  ? 'bg-[#0B1D3A] text-[#E0BF5A] shadow-sm'
                  : 'bg-white text-[#123261] ring-1 ring-[#CFE3F4] hover:bg-[#E7F2FA]'
              }`}
            >
              {idx + 1}. {item.title[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Cinematic Historical Stage */}
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1D3A] shadow-xl">
          <div className="relative h-[360px] w-full overflow-hidden md:h-[440px]">
            <img
              key={era.id}
              src={era.image}
              alt={era.title[lang]}
              referrerPolicy="no-referrer"
              className="animate-zoom-reveal h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/95 via-[#0B1D3A]/35 to-[#0B1D3A]/20" />
            <HeritageAtmosphere variant="subtle" showPalms={true} />

            {/* Floating era heading */}
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E0BF5A]">
                <Compass className="h-3.5 w-3.5" />
                <span>{era.year}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D4E8F8]">{era.characterMood[lang]}</span>
              </div>
              <h2 className="mt-1 font-display text-3xl font-bold md:text-5xl text-balance">
                {era.title[lang]}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#D8EBFA] md:text-base">
                {era.subtitle[lang]}
              </p>
            </div>
          </div>

          {/* Cikgu Sara storyteller strip */}
          <div className="flex flex-col items-start gap-4 border-t border-white/10 bg-[#0D2345] p-5 text-white sm:flex-row sm:items-center md:p-6">
            <CikguSaraAvatar size="sm" speaking={isSpeaking} />
            <div className="flex-1">
              <p className="text-xs font-semibold text-[#E0BF5A]">
                {lang === 'en' ? 'Cikgu Sara narrates' : 'Narasi Cikgu Sara'}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#E7F2FA]">{era.narration[lang]}</p>
            </div>
            <button
              type="button"
              onClick={handleSpeak}
              className="flex shrink-0 items-center gap-2 rounded-full bg-[#C8A238] px-4 py-2 text-xs font-semibold text-[#0B1D3A] transition hover:bg-[#E0BF5A]"
            >
              <Volume2 className="h-4 w-4" />
              {lang === 'en' ? 'Listen' : 'Dengar'}
            </button>
          </div>
        </div>
      </div>

      {/* Textbook notes & historical artifacts */}
      <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-12 md:px-6">
        <section className="rounded-2xl border border-[#D4E4F2] bg-white p-6 md:col-span-7">
          <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">
            {lang === 'en' ? 'Key Textbook Insights' : 'Isi Penting Buku Teks'}
          </h3>
          <ul className="mt-4 space-y-3">
            {era.highlights[lang].map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 border-b border-[#EDF4FA] pb-3 text-sm leading-relaxed text-[#1A3558] last:border-b-0 last:pb-0"
              >
                <span className="mt-0.5 font-mono text-xs font-semibold text-[#3B82B8] tabular-nums">
                  0{i + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
            {activeIndex < BAB1_ERAS.length - 1 ? (
              <button
                type="button"
                onClick={() => handleSelectEra(activeIndex + 1)}
                className="flex items-center gap-2 rounded-full bg-[#163C72] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0B1D3A]"
              >
                <span>
                  {lang === 'en'
                    ? `Next Era: ${BAB1_ERAS[activeIndex + 1].title.en}`
                    : `Zaman Seterusnya: ${BAB1_ERAS[activeIndex + 1].title.ms}`}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onOpenQuiz(1);
                }}
                className="flex items-center gap-2 rounded-full bg-[#C8A238] px-5 py-2.5 text-xs font-semibold text-[#0B1D3A] transition hover:bg-[#E0BF5A]"
              >
                <span>{lang === 'en' ? 'Take Chapter 1 Quiz' : 'Jawab Kuiz Bab 1'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-[#D4E4F2] bg-[#EAF3FA] p-6 md:col-span-5">
          <div className="flex items-center gap-2">
            <ScrollText className="h-4 w-4 text-[#163C72]" />
            <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">
              {lang === 'en' ? 'Historical Evidence & Artefacts' : 'Bukti Sejarah & Artifak'}
            </h3>
          </div>
          <div className="mt-4 space-y-3">
            {era.artifacts.map((art) => (
              <div
                key={art.name}
                onClick={() => audioEngine.playStoneSlide()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') audioEngine.playStoneSlide();
                }}
                className="cursor-pointer rounded-xl border border-[#C6DCEF] bg-white p-4 transition hover:border-[#3B82B8]"
              >
                <p className="text-sm font-semibold text-[#0B1D3A]">{art.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#355A82]">{art.detail[lang]}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
