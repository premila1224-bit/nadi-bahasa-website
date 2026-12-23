import React, { useState } from 'react';
import { Volume2, CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';
import {
  ARTIKULASI_TAMBAHAN,
  CONSONANTS,
  DIPHTHONGS,
  PHONOLOGY_MISSIONS,
  RANGKAP_VOKAL_EXAMPLES,
  SPEECH_ORGANS,
  VOWELS,
} from '../data/phonology';
import { audioEngine } from '../lib/audioEngine';
import type { Language, SpeechOrgan } from '../types';
import { CikguSaraAvatar } from './CikguSaraAssistant';
import { VocalTract3D } from './VocalTract3D';

interface Bab2PageProps {
  lang: Language;
  onOpenQuiz: (chapter: 1 | 2 | 3 | 4) => void;
}

type Bab2Tab = 'model3d' | 'modulA' | 'vokal' | 'konsonan' | 'diftong' | 'misi';

export const Bab2Page: React.FC<Bab2PageProps> = ({ lang, onOpenQuiz }) => {
  const [tab, setTab] = useState<Bab2Tab>('model3d');
  const [selectedOrgan, setSelectedOrgan] = useState<SpeechOrgan>(SPEECH_ORGANS[9]); // depan-lidah
  const [selectedVowel, setSelectedVowel] = useState(VOWELS[0]);
  const [selectedDiphthong, setSelectedDiphthong] = useState(DIPHTHONGS[0]);
  const [selectedConsonant, setSelectedConsonant] = useState(CONSONANTS[0]);
  const [consonantFilter, setConsonantFilter] = useState<'all' | 'asli' | 'pinjaman'>('all');
  const [nasalOpen, setNasalOpen] = useState(false);
  const [voicedActive, setVoicedActive] = useState(true);
  const [tongueTarget, setTongueTarget] = useState({ x: 0, y: 0.1 });
  const [jawOpen, setJawOpen] = useState(0.2);

  // Mission completion saved in localStorage
  const [completedMissions, setCompletedMissions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('nadi_bab2_missions');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [missionFeedback, setMissionFeedback] = useState<Record<string, string>>({});
  const [exploredOrgans, setExploredOrgans] = useState<string[]>([SPEECH_ORGANS[9].id]);

  const handleSelectOrgan = (organ: SpeechOrgan) => {
    setSelectedOrgan(organ);
    setExploredOrgans((prev) => (prev.includes(organ.id) ? prev : [...prev, organ.id]));
    setNasalOpen(organ.id === 'rongga-hidung' || organ.id === 'lelangit-lembut');
    setVoicedActive(organ.id === 'pita-suara');
    if (organ.id === 'hujung-lidah') setTongueTarget({ x: -0.4, y: 0.35 });
    else if (organ.id === 'belakang-lidah') setTongueTarget({ x: 0.45, y: 0.35 });
    else setTongueTarget({ x: 0, y: 0.12 });
    audioEngine.speak(`${organ.name}. ${organ.roleInSpeech[lang]}`, lang);
  };

  const handleSelectVowel = (v: (typeof VOWELS)[number]) => {
    audioEngine.playClick();
    setSelectedVowel(v);
    setTongueTarget(v.tongueTarget);
    setJawOpen(v.jawOpen);
    setNasalOpen(false);
    setVoicedActive(true);
    audioEngine.playFormantSound(
      v.formant[0],
      v.formant[1],
      undefined,
      undefined,
      v.examples.join(', '),
      lang,
    );
  };

  const handleSelectDiphthong = (d: (typeof DIPHTHONGS)[number]) => {
    audioEngine.playClick();
    setSelectedDiphthong(d);
    setNasalOpen(false);
    setVoicedActive(true);
    audioEngine.playFormantSound(
      d.formantStart[0],
      d.formantStart[1],
      d.formantEnd[0],
      d.formantEnd[1],
      d.examples.slice(0, 3).join(', '),
      lang,
    );
  };

  const handleAnswerMission = (missionId: string, chosenIdx: number, correctIdx: number) => {
    if (chosenIdx === correctIdx) {
      audioEngine.playSuccess();
      const updated = { ...completedMissions, [missionId]: true };
      setCompletedMissions(updated);
      localStorage.setItem('nadi_bab2_missions', JSON.stringify(updated));
      setMissionFeedback((p) => ({
        ...p,
        [missionId]: lang === 'en' ? 'Correct! Well done.' : 'Tahniah! Jawapan anda tepat.',
      }));
    } else {
      audioEngine.playWrong();
      setMissionFeedback((p) => ({
        ...p,
        [missionId]:
          lang === 'en'
            ? 'Not quite—try checking the tongue position or textbook note!'
            : 'Belum tepat—semak semula kedudukan lidah atau nota buku teks!',
      }));
    }
  };

  const filteredConsonants = CONSONANTS.filter((c) => {
    if (consonantFilter === 'asli') return !c.isBorrowed;
    if (consonantFilter === 'pinjaman') return c.isBorrowed;
    return true;
  });

  const tabs: { id: Bab2Tab; label: { ms: string; en: string } }[] = [
    { id: 'model3d', label: { ms: 'Model 3D (20 Organ)', en: '3D Model (20 Organs)' } },
    { id: 'modulA', label: { ms: 'Fonetik & Fonologi', en: 'Phonetics & Phonology' } },
    { id: 'vokal', label: { ms: 'Bunyi Vokal', en: 'Vowels' } },
    { id: 'konsonan', label: { ms: 'Bunyi Konsonan', en: 'Consonants' } },
    { id: 'diftong', label: { ms: 'Bunyi Diftong', en: 'Diphthongs' } },
    { id: 'misi', label: { ms: 'Misi Interaktif (5)', en: 'Missions (5)' } },
  ];

  const completedCount = Object.values(completedMissions).filter(Boolean).length;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pb-24 md:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#CFE2F0] pb-4">
        <div>
          <p className="text-xs font-medium text-[#3B82B8]">
            {lang === 'en' ? 'Chapter 2 · 3D Phonology Journey' : 'Bab 2 · Kembara Fonologi 3D'}
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
            {lang === 'en' ? 'Mystery of Speech Sound Production' : 'Misteri Penghasilan Bunyi Bahasa'}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <CikguSaraAvatar size="sm" />
          <div className="text-xs text-[#1A3B63]">
            <div className="font-semibold text-[#0B1D3A]">
              {lang === 'en' ? 'Progress' : 'Kemajuan'}: {completedCount}/5 {lang === 'en' ? 'Missions' : 'Misi'}
            </div>
            <div>
              {exploredOrgans.length}/20 {lang === 'en' ? 'organs explored' : 'organ diterokai'}
            </div>
          </div>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setTab(t.id);
            }}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === t.id
                ? 'bg-[#0B1D3A] text-[#E0BF5A]'
                : 'bg-white text-[#123261] ring-1 ring-[#CFE3F4] hover:bg-[#E7F2FA]'
            }`}
          >
            {t.label[lang]}
          </button>
        ))}
      </div>

      {/* TAB 1: Interactive 3D Human Vocal Tract */}
      {tab === 'model3d' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#8CC4E8]/40 bg-[#0E2547] shadow-xl">
            <div className="relative h-[420px] w-full md:h-[470px]">
              <VocalTract3D
                selectedOrganId={selectedOrgan.id}
                onSelectOrgan={handleSelectOrgan}
                tongueTarget={tongueTarget}
                jawOpen={jawOpen}
                nasalOpen={nasalOpen}
                voicedActive={voicedActive}
              />
              <div className="pointer-events-none absolute top-4 left-4 text-xs text-[#D6E9FA]">
                {lang === 'en'
                  ? 'Drag to rotate 360° · Scroll to zoom · Click any organ'
                  : 'Seret untuk pusing 360° · Tatal untuk zum · Klik mana-mana organ'}
              </div>
              {/* Compact controls bar */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-[#0B1D3A]/90 px-3 py-2 text-xs text-white">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setNasalOpen((v) => !v);
                  }}
                  className={`rounded-lg px-3 py-1 font-medium transition ${
                    nasalOpen ? 'bg-[#C8A238] text-[#0B1D3A]' : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {lang === 'en' ? 'Nasal Passage' : 'Laluan Hidung'}: {nasalOpen ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setVoicedActive((v) => !v);
                  }}
                  className={`rounded-lg px-3 py-1 font-medium transition ${
                    voicedActive ? 'bg-[#3B82B8] text-white' : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {lang === 'en' ? 'Vocal Fold Vibration' : 'Getaran Pita Suara'}:{' '}
                  {voicedActive ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {/* Selected Organ Card */}
            <div className="rounded-2xl border border-[#CFE2F0] bg-white p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-[#3B82B8]">
                    {selectedOrgan.nameEn} · {selectedOrgan.category}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#0B1D3A]">
                    {selectedOrgan.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    audioEngine.speak(
                      `${selectedOrgan.name}. ${selectedOrgan.function[lang]} ${selectedOrgan.roleInSpeech[lang]}`,
                      lang,
                    );
                  }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#163C72] text-white hover:bg-[#0B1D3A]"
                  aria-label="Listen"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#3B82B8]">
                    {lang === 'en' ? 'Position' : 'Kedudukan'}
                  </dt>
                  <dd className="text-[#183457]">{selectedOrgan.location[lang]}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#3B82B8]">
                    {lang === 'en' ? 'Function' : 'Fungsi'}
                  </dt>
                  <dd className="text-[#183457]">{selectedOrgan.function[lang]}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#3B82B8]">
                    {lang === 'en' ? 'Role in Speech' : 'Peranan dalam Penghasilan Bunyi'}
                  </dt>
                  <dd className="text-[#183457]">{selectedOrgan.roleInSpeech[lang]}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#3B82B8]">
                    {lang === 'en' ? 'Examples' : 'Contoh Bunyi'}
                  </dt>
                  <dd className="font-mono text-xs text-[#0B1D3A]">
                    {selectedOrgan.examples.join('  ·  ')}
                  </dd>
                </div>
              </dl>
            </div>

            {/* All 20 clickable speech organs */}
            <div className="rounded-2xl border border-[#CFE2F0] bg-[#EAF3FA] p-4">
              <p className="text-xs font-semibold text-[#0B1D3A]">
                {lang === 'en' ? 'All 20 Speech Organs:' : '20 Organ Pertuturan:'}
              </p>
              <div className="mt-2.5 flex max-h-48 flex-wrap gap-1.5 overflow-y-auto pr-1">
                {SPEECH_ORGANS.map((o) => {
                  const isActive = o.id === selectedOrgan.id;
                  const seen = exploredOrgans.includes(o.id);
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        handleSelectOrgan(o);
                      }}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                        isActive
                          ? 'bg-[#0B1D3A] text-[#E0BF5A]'
                          : seen
                            ? 'bg-white text-[#123261] ring-1 ring-[#3B82B8]/50'
                            : 'bg-white/80 text-[#355A82] hover:bg-white'
                      }`}
                    >
                      {o.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Module A - Fonetik & Fonologi */}
      {tab === 'modulA' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0B1D3A]">
              {lang === 'en' ? 'Phonetics vs Phonology' : 'Definisi Fonetik dan Fonologi'}
            </h2>
            <div className="border-b border-[#E5EFF7] pb-3">
              <h3 className="text-sm font-semibold text-[#163C72]">Fonetik (Phonetics)</h3>
              <p className="mt-1 text-sm text-[#27466D]">
                {lang === 'en'
                  ? 'Studies the physical production, transmission, and perception of all human speech sounds.'
                  : 'Kajian tentang bunyi-bunyi bahasa dari segi penghasilan (artikulasi), sifat fizikal (akustik), dan pendengaran (auditori).'}
              </p>
            </div>
            <div className="border-b border-[#E5EFF7] pb-3">
              <h3 className="text-sm font-semibold text-[#163C72]">Fonologi (Phonology)</h3>
              <p className="mt-1 text-sm text-[#27466D]">
                {lang === 'en'
                  ? 'Studies the sound system and meaningful patterns of a specific language.'
                  : 'Kajian tentang sistem bunyi dalam sesuatu bahasa yang berfungsi membezakan makna.'}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#163C72]">
                {lang === 'en' ? 'Minimal Pairs & Allophones' : 'Pasangan Minimal & Alofon'}
              </h3>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F3F8FC] p-3.5">
                  <p className="font-mono text-sm font-semibold text-[#0B1D3A]">/tukul/ ↔ /pukul/</p>
                  <p className="mt-1 text-xs text-[#355A82]">
                    {lang === 'en'
                      ? 'Phonemes /t/ and /p/ change word meaning.'
                      : 'Fonem /t/ dan /p/ membezakan makna perkataan.'}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F3F8FC] p-3.5">
                  <p className="font-mono text-sm font-semibold text-[#0B1D3A]">/tengok/ → [tengoʔ]</p>
                  <p className="mt-1 text-xs text-[#355A82]">
                    {lang === 'en'
                      ? 'Allophone [ʔ] replaces /k/ at syllable end without changing meaning.'
                      : 'Alofon hentian glotis [ʔ] bagi fonem /k/ tanpa mengubah makna.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0B1D3A]">
              {lang === 'en' ? 'Malay Syllable Structure' : 'Struktur Suku Kata Bahasa Melayu'}
            </h2>
            <p className="text-sm text-[#27466D]">
              {lang === 'en'
                ? 'Textbook example: “keistimewaan” splits into 6 syllables combining open (ends in vowel) and closed (ends in consonant) patterns:'
                : 'Contoh buku teks: perkataan “keistimewaan” dipecahkan kepada 6 suku kata terbuka dan tertutup:'}
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { s: 'ke', p: 'KV', open: true },
                { s: 'is', p: 'VK', open: false },
                { s: 'ti', p: 'KV', open: true },
                { s: 'me', p: 'KV', open: true },
                { s: 'wa', p: 'KV', open: true },
                { s: 'an', p: 'VK', open: false },
              ].map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    audioEngine.speak(item.s, 'ms');
                  }}
                  className={`rounded-xl px-4 py-3 text-center transition ${
                    item.open
                      ? 'bg-[#E7F2FA] text-[#0B1D3A] ring-1 ring-[#8CC4E8]'
                      : 'bg-[#0B1D3A] text-white'
                  }`}
                >
                  <div className="font-display text-2xl font-bold">{item.s}</div>
                  <div className="font-mono text-[11px] opacity-80">
                    {item.p} · {item.open ? (lang === 'en' ? 'Open' : 'Terbuka') : lang === 'en' ? 'Closed' : 'Tertutup'}
                  </div>
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-[#EAF3FA] p-4 text-xs text-[#1A3B63]">
              <strong>{lang === 'en' ? 'Tip:' : 'Nota:'}</strong>{' '}
              {lang === 'en'
                ? 'Open syllables (suku kata terbuka) end with a vowel (a, e, i, o, u). Closed syllables (suku kata tertutup) end with a consonant.'
                : 'Suku kata terbuka berakhir dengan huruf vokal (a, e, i, o, u), manakala suku kata tertutup berakhir dengan huruf konsonan.'}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Bunyi Vokal */}
      {tab === 'vokal' && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Interactive Vowel Trapezium Chart */}
            <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[#0B1D3A]">
                {lang === 'en' ? 'Interactive Vowel Position Chart' : 'Carta Kedudukan 6 Vokal Melayu'}
              </h2>
              <p className="mt-1 text-xs text-[#3B648E]">
                {lang === 'en'
                  ? 'Click any vowel symbol to hear its sound and animate tongue height.'
                  : 'Klik mana-mana simbol vokal untuk mendengar bunyi dan melihat kedudukan lidah.'}
              </p>

              <div className="relative mt-4 h-72 w-full rounded-2xl border border-[#D4E4F2] bg-[#F3F8FC] p-4">
                {/* Axis labels */}
                <div className="flex justify-between text-[11px] font-medium text-[#3B82B8]">
                  <span>{lang === 'en' ? 'Front (Depan)' : 'Depan'}</span>
                  <span>{lang === 'en' ? 'Central (Tengah)' : 'Tengah'}</span>
                  <span>{lang === 'en' ? 'Back (Belakang)' : 'Belakang'}</span>
                </div>
                <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polygon points="16,16 86,16 80,52 44,86 30,86" fill="none" stroke="#8CC4E8" strokeWidth="0.8" strokeDasharray="2 2" />
                </svg>
                {VOWELS.map((v) => (
                  <button
                    key={v.symbol}
                    type="button"
                    onClick={() => handleSelectVowel(v)}
                    style={{ left: `${v.chartX}%`, top: `${v.chartY}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full font-mono text-base font-semibold shadow-md transition ${
                      selectedVowel.symbol === v.symbol
                        ? 'scale-110 bg-[#0B1D3A] text-[#E0BF5A] ring-4 ring-[#E0BF5A]/40'
                        : 'bg-white text-[#123261] ring-1 ring-[#8CC4E8] hover:bg-[#E7F2FA]'
                    }`}
                  >
                    {v.symbol}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Vowel Details + Live mini tongue */}
            <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 lg:col-span-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-2xl font-bold text-[#163C72]">
                    {selectedVowel.symbol}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">
                    {selectedVowel.name[lang]}
                  </h3>
                  <p className="text-xs text-[#3B82B8]">{selectedVowel.lipRounding[lang]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectVowel(selectedVowel)}
                  className="flex items-center gap-1.5 rounded-full bg-[#C8A238] px-4 py-2 text-xs font-semibold text-[#0B1D3A] hover:bg-[#E0BF5A]"
                >
                  <Volume2 className="h-4 w-4" />
                  {lang === 'en' ? 'Pronounce' : 'Sebut'}
                </button>
              </div>
              <p className="text-sm leading-relaxed text-[#1A3558]">{selectedVowel.explanation[lang]}</p>
              <div className="flex flex-wrap gap-2">
                {selectedVowel.examples.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      audioEngine.speak(ex, 'ms');
                    }}
                    className="rounded-lg bg-[#E7F2FA] px-3 py-1.5 text-sm font-medium text-[#0B1D3A] hover:bg-[#D1E7F7]"
                  >
                    {ex}
                  </button>
                ))}
              </div>

              {/* Rangkap Vokal & Artikulasi Tambahan */}
              <div className="border-t border-[#E5EFF7] pt-4">
                <h4 className="text-xs font-semibold text-[#163C72]">
                  {lang === 'en' ? 'Vowel Clusters (Rangkap Vokal — 2 Syllables)' : 'Rangkap Vokal (Dua Suku Kata)'}
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {RANGKAP_VOKAL_EXAMPLES.map((rv) => (
                    <button
                      key={rv.word}
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        audioEngine.speak(rv.word, 'ms');
                      }}
                      className="rounded-md border border-[#CFE2F0] bg-[#F8FBFE] px-2.5 py-1 text-xs text-[#123261] hover:bg-[#E7F2FA]"
                    >
                      <strong>{rv.word}</strong> <span className="text-[#3B82B8]">({rv.split})</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ARTIKULASI_TAMBAHAN.map((art) => (
              <div key={art.id} className="rounded-2xl border border-[#CFE2F0] bg-white p-4">
                <h4 className="text-sm font-bold text-[#0B1D3A]">{art.title[lang]}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#355A82]">{art.desc[lang]}</p>
                <p className="mt-2 font-mono text-xs font-medium text-[#163C72]">{art.example}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Bunyi Konsonan */}
      {tab === 'konsonan' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1 rounded-lg bg-[#E3EEF7] p-1">
              {(['all', 'asli', 'pinjaman'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setConsonantFilter(f);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    consonantFilter === f
                      ? 'bg-white text-[#0B1D3A] shadow-sm'
                      : 'text-[#355A82] hover:text-[#0B1D3A]'
                  }`}
                >
                  {f === 'all'
                    ? lang === 'en' ? 'All Consonants' : 'Semua'
                    : f === 'asli'
                      ? lang === 'en' ? 'Native (Asli)' : 'Konsonan Asli'
                      : lang === 'en' ? 'Borrowed (Pinjaman)' : 'Konsonan Pinjaman'}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#3B648E]">
              {lang === 'en'
                ? '7 Manners: Plosive, Affricate, Fricative, Lateral, Trill, Nasal, Approximant'
                : '7 Cara: Letupan · Letusan · Geseran · Sisian · Getaran · Sengauan · Separuh vokal'}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:col-span-8">
              {filteredConsonants.map((c) => (
                <button
                  key={c.symbol}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setSelectedConsonant(c);
                    setNasalOpen(c.nasal);
                    setVoicedActive(c.voiced);
                    audioEngine.speak(c.examples[0], 'ms');
                  }}
                  className={`rounded-xl border p-3 text-center transition ${
                    selectedConsonant.symbol === c.symbol
                      ? 'border-[#0B1D3A] bg-[#0B1D3A] text-[#E0BF5A]'
                      : 'border-[#CFE2F0] bg-white text-[#0B1D3A] hover:border-[#3B82B8] hover:bg-[#E7F2FA]'
                  }`}
                >
                  <div className="font-mono text-base font-bold">{c.symbol}</div>
                  <div className="mt-0.5 text-[10px] opacity-75">{c.place}</div>
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl font-bold text-[#0B1D3A]">
                  {selectedConsonant.symbol}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    audioEngine.speak(selectedConsonant.examples.join(', '), 'ms');
                  }}
                  className="rounded-full bg-[#163C72] p-2 text-white hover:bg-[#0B1D3A]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <p className="text-xs font-medium text-[#3B82B8]">
                {selectedConsonant.place} · {selectedConsonant.manner} ·{' '}
                {selectedConsonant.voiced
                  ? lang === 'en' ? 'Voiced' : 'Bersuara'
                  : lang === 'en' ? 'Voiceless' : 'Tak bersuara'}
              </p>
              <p className="text-sm text-[#1A3558]">{selectedConsonant.note[lang]}</p>
              <div className="pt-2">
                <p className="text-xs font-semibold text-[#163C72]">
                  {lang === 'en' ? 'Examples:' : 'Contoh perkataan:'}
                </p>
                <p className="mt-1 text-sm text-[#0B1D3A]">
                  {selectedConsonant.examples.join('  ·  ')}
                </p>
              </div>
              {selectedConsonant.nasal && (
                <p className="rounded-lg bg-[#E7F2FA] px-3 py-2 text-xs text-[#163C72]">
                  {lang === 'en'
                    ? 'Soft palate lowers so air exits through the nasal cavity.'
                    : 'Lelangit lembut diturunkan supaya udara keluar melalui rongga hidung.'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Bunyi Diftong */}
      {tab === 'diftong' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-[#0B1D3A]">
              {lang === 'en' ? 'Animated Tongue Glide (3 Diphthongs)' : 'Geluncuran Lidah (3 Diftong Melayu)'}
            </h2>
            <div className="mt-3 flex gap-2">
              {DIPHTHONGS.map((d) => (
                <button
                  key={d.symbol}
                  type="button"
                  onClick={() => handleSelectDiphthong(d)}
                  className={`rounded-lg px-4 py-2 font-mono text-sm font-bold transition ${
                    selectedDiphthong.symbol === d.symbol
                      ? 'bg-[#0B1D3A] text-[#E0BF5A]'
                      : 'bg-[#E7F2FA] text-[#123261] hover:bg-[#D1E7F7]'
                  }`}
                >
                  {d.symbol}
                </button>
              ))}
            </div>

            <div className="relative mt-4 h-64 w-full rounded-2xl border border-[#D4E4F2] bg-[#F3F8FC]">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <defs>
                  <marker id="glideArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#C8A238" />
                  </marker>
                </defs>
                <polygon points="16,16 86,16 80,52 44,86 30,86" fill="none" stroke="#8CC4E8" strokeWidth="1" strokeDasharray="2 2" />
                <line
                  x1={selectedDiphthong.startPos.x}
                  y1={selectedDiphthong.startPos.y}
                  x2={selectedDiphthong.endPos.x}
                  y2={selectedDiphthong.endPos.y}
                  stroke="#C8A238"
                  strokeWidth="2.8"
                  markerEnd="url(#glideArrow)"
                />
                <circle cx={selectedDiphthong.startPos.x} cy={selectedDiphthong.startPos.y} r="4.5" fill="#163C72" />
                <circle cx={selectedDiphthong.endPos.x} cy={selectedDiphthong.endPos.y} r="4.5" fill="#C8A238" />
                <text x={selectedDiphthong.startPos.x} y={selectedDiphthong.startPos.y + 9} textAnchor="middle" fontSize="5" fill="#0B1D3A" fontWeight="bold">
                  {lang === 'en' ? 'Start' : 'Mula'}
                </text>
                <text x={selectedDiphthong.endPos.x} y={selectedDiphthong.endPos.y - 6} textAnchor="middle" fontSize="5" fill="#163C72" fontWeight="bold">
                  {lang === 'en' ? 'End' : 'Akhir'}
                </text>
              </svg>
            </div>
          </div>

          <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 lg:col-span-6 space-y-4">
            <div className="flex items-start justify-between">
              <h3 className="font-display text-3xl font-bold text-[#0B1D3A]">
                {selectedDiphthong.name[lang]}
              </h3>
              <button
                type="button"
                onClick={() => handleSelectDiphthong(selectedDiphthong)}
                className="flex items-center gap-1.5 rounded-full bg-[#C8A238] px-4 py-2 text-xs font-semibold text-[#0B1D3A]"
              >
                <Volume2 className="h-4 w-4" />
                {lang === 'en' ? 'Play Glide' : 'Dengar'}
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#1A3558]">{selectedDiphthong.explanation[lang]}</p>
            <div>
              <p className="text-xs font-semibold text-[#3B82B8]">
                {lang === 'en' ? 'Textbook Examples:' : 'Contoh Buku Teks:'}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedDiphthong.examples.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      audioEngine.speak(ex, 'ms');
                    }}
                    className="rounded-lg bg-[#E7F2FA] px-3 py-1.5 text-sm font-medium text-[#0B1D3A] hover:bg-[#D1E7F7]"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-[#EAF3FA] p-4 text-xs leading-relaxed text-[#1A3B63]">
              <strong>{lang === 'en' ? 'Diphthong vs Vowel Cluster:' : 'Beza Diftong vs Rangkap Vokal:'}</strong>{' '}
              {lang === 'en'
                ? 'In “pu-lau”, /au/ glides inside ONE syllable (diphthong). In “ka-ut”, /a/ and /u/ form TWO distinct syllables (vowel cluster).'
                : 'Dalam “pu-lau”, /au/ merupakan satu geluncuran dalam SATU suku kata (diftong). Dalam “ka-ut”, /a/ dan /u/ terpisah dalam DUA suku kata (rangkap vokal).'}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: 5 Interactive Phonology Missions */}
      {tab === 'misi' && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {PHONOLOGY_MISSIONS.map((m) => {
              const done = Boolean(completedMissions[m.id]);
              return (
                <div
                  key={m.id}
                  className="rounded-2xl border border-[#CFE2F0] bg-white p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-[#0B1D3A]">{m.title[lang]}</h3>
                      <p className="text-xs text-[#3B648E]">{m.desc[lang]}</p>
                    </div>
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <HelpCircle className="h-5 w-5 shrink-0 text-[#8CC4E8]" />
                    )}
                  </div>
                  <p className="text-sm font-medium text-[#123261]">{m.question[lang]}</p>
                  <div className="flex flex-wrap gap-2">
                    {m.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAnswerMission(m.id, idx, m.answer)}
                        className="rounded-lg border border-[#CFE2F0] bg-[#F4F9FD] px-3 py-1.5 text-xs font-medium text-[#0B1D3A] transition hover:bg-[#163C72] hover:text-white"
                      >
                        {opt[lang]}
                      </button>
                    ))}
                  </div>
                  {missionFeedback[m.id] && (
                    <p
                      className={`text-xs font-medium ${
                        done ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {missionFeedback[m.id]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onOpenQuiz(2);
              }}
              className="flex items-center gap-2 rounded-full bg-[#C8A238] px-5 py-2.5 text-xs font-semibold text-[#0B1D3A] hover:bg-[#E0BF5A]"
            >
              <span>{lang === 'en' ? 'Proceed to Chapter 2 Quiz' : 'Jawab Kuiz Bab 2'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
