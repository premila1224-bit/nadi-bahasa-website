import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  User,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  AUDIO_TRACKS,
  FLASHCARDS,
  HISTORICAL_LOCATIONS,
  IMAGES,
  QUIZ_QUESTIONS,
  VIDEO_EPISODES,
} from '../data/syllabus';
import { audioEngine } from '../lib/audioEngine';
import type { Language } from '../types';
import { CikguSaraAvatar } from './CikguSaraAssistant';
import { Gallery3D, type GalleryArtifactId } from './Gallery3D';
import { HeritageAtmosphere } from './HeritageAtmosphere';

/* ---------------- 1. NOTA INFOGRAFIK ---------------- */
export const NotaInfografikPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [chapter, setChapter] = useState<1 | 2 | 3 | 4>(1);

  const mindMaps: Record<
    1 | 2 | 3 | 4,
    { title: { ms: string; en: string }; branches: { head: string; items: string[] }[] }
  > = {
    1: {
      title: {
        ms: 'Peta Minda: Sejarah & Perkembangan Bahasa Melayu',
        en: 'Mind Map: History & Evolution of Bahasa Melayu',
      },
      branches: [
        {
          head: lang === 'en' ? 'Origins' : 'Asal Usul',
          items: ['Filum Austronesia (>5,000 thn)', 'Melayu Proto (2,500 SM)', 'Melayu Deutro (1,500 SM)'],
        },
        {
          head: lang === 'en' ? 'Old Malay (7th–13th C)' : 'Bahasa Melayu Kuno',
          items: ['Srivijaya · Tulisan Pallava', 'Kedukan Bukit (683 M)', 'Talang Tuwo & Kota Kapur'],
        },
        {
          head: lang === 'en' ? 'Classical Malay' : 'Bahasa Melayu Klasik',
          items: ['Melaka & Islam · Tulisan Jawi', 'Batu Bersurat Terengganu (1303 M)', 'Sulalatus Salatin'],
        },
        {
          head: lang === 'en' ? 'Modern Malay' : 'Bahasa Melayu Moden',
          items: ['Abdullah Munsyi & Raja Ali Haji', 'DBP (22 Jun 1956)', 'Perkara 152 Perlembagaan'],
        },
      ],
    },
    2: {
      title: { ms: 'Peta Minda: Fonologi Bahasa Melayu', en: 'Mind Map: Malay Phonology' },
      branches: [
        {
          head: lang === 'en' ? 'Core Concepts' : 'Konsep Asas',
          items: ['Fonem (/tukul/ vs /pukul/)', 'Alofon ([tengoʔ])', 'Suku Kata (ke-is-ti-me-wa-an)'],
        },
        {
          head: lang === 'en' ? '6 Vowels' : '6 Bunyi Vokal',
          items: ['/i/ (ikat) · /e/ (enak)', '/a/ (angkat) · /ə/ (empuk)', '/u/ (umbut) · /o/ (obor-obor)'],
        },
        {
          head: lang === 'en' ? '3 Diphthongs' : '3 Bunyi Diftong',
          items: ['/ai/ (rambai, petai)', '/au/ (pulau, lemau)', '/oi/ (amboi, boikot)'],
        },
        {
          head: lang === 'en' ? 'Consonants' : 'Bunyi Konsonan',
          items: ['7 Cara Artikulasi', 'Asli: Dwibibir hingga Glotis', 'Pinjaman: /f, v, θ, ð, z, ʃ, x, ɣ, q/'],
        },
      ],
    },
    3: {
      title: { ms: 'Peta Minda: Membaca secara Kritis', en: 'Mind Map: Critical Reading' },
      branches: [
        {
          head: lang === 'en' ? 'Reading Methods' : 'Teknik Membaca',
          items: ['Skimming (gambaran umum)', 'Scanning (fakta khusus)', 'SQ3R & KWLH'],
        },
        {
          head: lang === 'en' ? 'Logic Patterns' : 'Pola Pemikiran',
          items: ['Deduktif (umum → khusus)', 'Induktif (khusus → umum)', 'Analogi & Sebab-Akibat'],
        },
        {
          head: lang === 'en' ? 'Evidence' : 'Penilaian Bukti',
          items: ['Fakta objektif vs Pendapat', 'Isi tersurat vs tersirat', 'Inferens yang rasional'],
        },
      ],
    },
    4: {
      title: { ms: 'Peta Minda: Penulisan Esei STPM', en: 'Mind Map: STPM Essay Writing' },
      branches: [
        {
          head: lang === 'en' ? 'Paragraph Craft' : 'Binaan Perenggan',
          items: ['Ayat Topik (Isi utama)', 'Ayat Huraian (Mengapa)', 'Contoh & Ayat Penegas'],
        },
        {
          head: lang === 'en' ? 'Cohesion' : 'Kohesi & Koheren',
          items: ['Pertautan tatabahasa', 'Kesinambungan idea logik', 'Penanda wacana tepat'],
        },
        {
          head: lang === 'en' ? 'Discourse Markers' : 'Penanda Wacana',
          items: ['Tambahan: Selain itu', 'Pertentangan: Sebaliknya', 'Penutup: Tuntasnya'],
        },
      ],
    },
  };

  const map = mindMaps[chapter];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pb-24 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#CFE2F0] pb-4">
        <div>
          <p className="text-xs font-medium text-[#3B82B8]">
            {lang === 'en' ? 'Visual Notes & Mind Maps' : 'Nota Infografik & Peta Minda'}
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
            {lang === 'en' ? 'Infographic Notes' : 'Nota Infografik'}
          </h1>
        </div>
        <div className="flex gap-1.5 rounded-lg bg-[#E3EEF7] p-1">
          {([1, 2, 3, 4] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                audioEngine.playPaperFlip();
                setChapter(c);
              }}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                chapter === c ? 'bg-[#0B1D3A] text-[#E0BF5A]' : 'text-[#123261] hover:bg-white'
              }`}
            >
              {lang === 'en' ? `Ch. ${c}` : `Bab ${c}`}
            </button>
          ))}
        </div>
      </div>

      {/* Central Mind Map Visual */}
      <div className="rounded-3xl border border-[#CFE2F0] bg-gradient-to-br from-[#F7FBFF] to-[#E6F1FA] p-6 md:p-8">
        <div className="mx-auto max-w-xl rounded-2xl bg-[#0B1D3A] px-6 py-4 text-center text-white shadow-md">
          <h2 className="font-display text-2xl font-bold text-[#E0BF5A]">{map.title[lang]}</h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {map.branches.map((b, i) => (
            <div
              key={b.head}
              onClick={() => audioEngine.playClick()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') audioEngine.playClick();
              }}
              className="cursor-pointer rounded-2xl border border-[#C6DCEF] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#3B82B8]"
            >
              <span className="font-mono text-xs text-[#3B82B8]">0{i + 1}</span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0B1D3A]">{b.head}</h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#27466D]">
                {b.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A238]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 2. WAJIB INGAT (Flashcards + Reminders) ---------------- */
export const WajibIngatPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [filterCh, setFilterCh] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [reminders, setReminders] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nadi_reminders');
      return saved
        ? JSON.parse(saved)
        : [
            'Hafal 4 batu bersurat utama Srivijaya (683–686 M)',
            'Bezakan diftong (/ai, au, oi/) dan rangkap vokal',
          ];
    } catch {
      return [];
    }
  });
  const [newReminder, setNewReminder] = useState('');

  const visibleCards =
    filterCh === 0 ? FLASHCARDS : FLASHCARDS.filter((fc) => fc.chapter === filterCh);

  const toggleFlip = (id: string) => {
    audioEngine.playPaperFlip();
    setFlipped((p) => ({ ...p, [id]: !p[id] }));
  };

  const addReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReminder.trim()) return;
    audioEngine.playSuccess();
    const updated = [...reminders, newReminder.trim()];
    setReminders(updated);
    localStorage.setItem('nadi_reminders', JSON.stringify(updated));
    setNewReminder('');
  };

  const removeReminder = (idx: number) => {
    audioEngine.playClick();
    const updated = reminders.filter((_, i) => i !== idx);
    setReminders(updated);
    localStorage.setItem('nadi_reminders', JSON.stringify(updated));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 pb-24 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#CFE2F0] pb-4">
        <div>
          <p className="text-xs font-medium text-[#3B82B8]">
            {lang === 'en' ? 'Exam Essentials & Flashcards' : 'Fakta Penting & Kad Imbas Peperiksaan'}
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
            {lang === 'en' ? 'Must Remember' : 'Wajib Ingat'}
          </h1>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {([0, 1, 2, 3, 4] as const).map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setFilterCh(ch);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filterCh === ch
                  ? 'bg-[#0B1D3A] text-[#E0BF5A]'
                  : 'bg-white text-[#123261] ring-1 ring-[#CFE3F4] hover:bg-[#E7F2FA]'
              }`}
            >
              {ch === 0 ? (lang === 'en' ? 'All' : 'Semua') : lang === 'en' ? `Ch. ${ch}` : `Bab ${ch}`}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Flip Flashcards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleCards.map((fc) => {
          const isFlipped = Boolean(flipped[fc.id]);
          return (
            <div
              key={fc.id}
              onClick={() => toggleFlip(fc.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') toggleFlip(fc.id);
              }}
              className="flip-perspective h-52 cursor-pointer"
            >
              <div className={`flip-inner h-full w-full ${isFlipped ? 'is-flipped' : ''}`}>
                <div className="flip-face absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#C6DCEF] bg-white p-5 shadow-sm">
                  <span className="text-xs font-medium text-[#3B82B8]">
                    {lang === 'en' ? `Chapter ${fc.chapter}` : `Bab ${fc.chapter}`}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0B1D3A] text-center">
                    {fc.term[lang]}
                  </h3>
                  <span className="text-center text-[11px] text-[#5B7FA4]">
                    {lang === 'en' ? 'Click to reveal definition' : 'Klik untuk lihat definisi'}
                  </span>
                </div>
                <div className="flip-face flip-back absolute inset-0 flex flex-col justify-between rounded-2xl bg-[#0B1D3A] p-5 text-white shadow-md">
                  <span className="text-[11px] text-[#E0BF5A]">{fc.term[lang]}</span>
                  <p className="text-xs leading-relaxed text-[#E7F2FA]">{fc.definition[lang]}</p>
                  <p className="font-mono text-[11px] text-[#8CC4E8]">{fc.example[lang]}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Study Reminders Tracker */}
      <div className="rounded-2xl border border-[#CFE2F0] bg-[#EAF3FA] p-6">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[#163C72]" />
          <h2 className="font-display text-2xl font-bold text-[#0B1D3A]">
            {lang === 'en' ? 'Study Reminders' : 'Peringatan Ulang Kaji'}
          </h2>
        </div>
        <form onSubmit={addReminder} className="mt-4 flex flex-wrap gap-2">
          <input
            type="text"
            value={newReminder}
            onChange={(e) => setNewReminder(e.target.value)}
            placeholder={
              lang === 'en' ? 'Add a revision reminder...' : 'Tambah nota peringatan ulang kaji...'
            }
            className="flex-1 min-w-[220px] rounded-full bg-white px-4 py-2 text-sm text-[#0B1D3A] ring-1 ring-[#C6DCEF] outline-none focus:ring-[#3B82B8]"
          />
          <button
            type="submit"
            className="flex items-center gap-1.5 rounded-full bg-[#163C72] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B1D3A]"
          >
            <Plus className="h-4 w-4" />
            {lang === 'en' ? 'Add' : 'Tambah'}
          </button>
        </form>
        <ul className="mt-4 space-y-2">
          {reminders.map((r, i) => (
            <li
              key={i}
              className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-2.5 text-sm text-[#0B1D3A]"
            >
              <span>{r}</span>
              <button
                type="button"
                onClick={() => removeReminder(i)}
                className="text-[#6B87A5] hover:text-red-600"
                aria-label="Remove"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* ---------------- 3. GALERI 3D ---------------- */
export const GaleriPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [active, setActive] = useState<GalleryArtifactId>('batu');

  const items: {
    id: GalleryArtifactId;
    title: { ms: string; en: string };
    era: string;
    desc: { ms: string; en: string };
  }[] = [
    {
      id: 'batu',
      title: { ms: 'Batu Bersurat Kedukan Bukit', en: 'Kedukan Bukit Inscription' },
      era: '683 M · Srivijaya',
      desc: {
        ms: 'Batu sungai berukir tulisan Pallava ini ialah bukti penting awal Bahasa Melayu Kuno yang mencatatkan pelayaran Dapunta Hyang.',
        en: 'This Pallava-inscribed river stone preserves one of the earliest Old Malay records of Dapunta Hyang’s expedition.',
      },
    },
    {
      id: 'manuskrip',
      title: { ms: 'Manuskrip Jawi & Rehal', en: 'Jawi Manuscript & Rehal' },
      era: 'Abad ke-14 – ke-18 M',
      desc: {
        ms: 'Karya persuratan Melayu klasik ditulis dengan dakwat di atas kertas halus dan diletakkan di atas rehal kayu berukir.',
        en: 'Classical Malay manuscripts were penned in ink and placed upon intricately carved wooden rehal stands.',
      },
    },
    {
      id: 'rumah',
      title: { ms: 'Rumah Kutai Tradisional Melayu', en: 'Traditional Malay Stilt House' },
      era: 'Seni Bina Warisan',
      desc: {
        ms: 'Seni bina rumah kayu bertiang tinggi menyesuaikan pengudaraan tropika dengan bumbung berukir dan tebar layar halus.',
        en: 'Elevated timber architecture engineered for tropical ventilation with sweeping roofs and carved gables.',
      },
    },
    {
      id: 'keris',
      title: { ms: 'Keris & Tepak Sirih Diraja', en: 'Heritage Keris & Betel Box' },
      era: 'Adat & Budaya Melayu',
      desc: {
        ms: 'Lambang kehalusan seni tukang Melayu dan adab menyambut tetamu dalam majlis rasmi serta perkahwinan tradisional.',
        en: 'Symbols of Malay craftsmanship and hospitality rituals during royal and cultural ceremonies.',
      },
    },
  ];

  const current = items.find((x) => x.id === active) ?? items[0];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pb-24 md:px-6">
      <div className="border-b border-[#CFE2F0] pb-4">
        <p className="text-xs font-medium text-[#3B82B8]">
          {lang === 'en' ? 'Interactive 3D Heritage Objects' : 'Objek Warisan 3D Interaktif'}
        </p>
        <h1 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
          {lang === 'en' ? '3D Gallery' : 'Galeri'}
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-3xl border border-[#8CC4E8]/40 bg-[#0E2547] shadow-xl lg:col-span-8">
          <div className="relative h-[430px] w-full">
            <Gallery3D activeArtifact={active} />
            <div className="pointer-events-none absolute top-4 left-4 text-xs text-[#D6E9FA]">
              {lang === 'en'
                ? 'Drag to orbit 360° · Scroll to zoom'
                : 'Seret untuk pusing 360° · Tatal untuk zum'}
            </div>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-4">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                audioEngine.playStoneSlide();
                setActive(item.id);
              }}
              className={`block w-full rounded-2xl border p-4 text-left transition ${
                active === item.id
                  ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                  : 'border-[#CFE2F0] bg-white text-[#0B1D3A] hover:border-[#3B82B8]'
              }`}
            >
              <p
                className={`text-[11px] font-medium ${
                  active === item.id ? 'text-[#E0BF5A]' : 'text-[#3B82B8]'
                }`}
              >
                {item.era}
              </p>
              <h3 className="mt-0.5 font-display text-xl font-bold">{item.title[lang]}</h3>
            </button>
          ))}

          <div className="rounded-2xl bg-[#EAF3FA] p-4">
            <p className="text-xs leading-relaxed text-[#183457]">{current.desc[lang]}</p>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                audioEngine.speak(`${current.title[lang]}. ${current.desc[lang]}`, lang);
              }}
              className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#163C72] hover:underline"
            >
              <Volume2 className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Listen to Cikgu Sara' : 'Dengar Penerangan Cikgu Sara'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 4. VIDEO DOCUMENTARY ---------------- */
export const VideoPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selected, setSelected] = useState(VIDEO_EPISODES[0]);
  const [playing, setPlaying] = useState(false);

  const handlePlay = (ep: (typeof VIDEO_EPISODES)[number]) => {
    audioEngine.playClick();
    setSelected(ep);
    setPlaying(true);
    audioEngine.speak(ep.narration[lang], lang);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pb-24 md:px-6">
      <div className="border-b border-[#CFE2F0] pb-4">
        <p className="text-xs font-medium text-[#3B82B8]">
          {lang === 'en' ? 'Documentary Episodes' : 'Episod Dokumentari Pendidikan'}
        </p>
        <h1 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
          {lang === 'en' ? 'Video' : 'Video'}
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-3xl bg-[#0B1D3A] shadow-xl lg:col-span-8">
          <div className="relative h-72 w-full overflow-hidden md:h-96">
            <img
              src={selected.image}
              alt={selected.title[lang]}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-[4000ms] ${
                playing ? 'scale-110' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/90 via-transparent to-[#0B1D3A]/20" />
            <HeritageAtmosphere variant="subtle" showPalms={false} />
            <button
              type="button"
              onClick={() => handlePlay(selected)}
              className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#C8A238] text-[#0B1D3A] shadow-xl transition hover:scale-105 hover:bg-[#E0BF5A]"
              aria-label="Play Episode"
            >
              <Play className="ml-0.5 h-7 w-7 fill-current" />
            </button>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-xs text-[#E0BF5A]">
                {lang === 'en' ? `Chapter ${selected.chapter}` : `Bab ${selected.chapter}`} ·{' '}
                {selected.duration}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold md:text-3xl">
                {selected.title[lang]}
              </h2>
            </div>
          </div>
          <div className="p-6 text-sm leading-relaxed text-[#E7F2FA]">
            <p>{selected.synopsis[lang]}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#8CC4E8]">
              {selected.keyPoints.map((kp, i) => (
                <span key={i}>• {kp[lang]}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-4">
          {VIDEO_EPISODES.map((ep) => (
            <button
              key={ep.id}
              type="button"
              onClick={() => handlePlay(ep)}
              className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${
                selected.id === ep.id
                  ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                  : 'border-[#CFE2F0] bg-white text-[#0B1D3A] hover:border-[#3B82B8]'
              }`}
            >
              <img
                src={ep.image}
                alt={ep.title[lang]}
                referrerPolicy="no-referrer"
                className="h-16 w-20 shrink-0 rounded-xl object-cover"
              />
              <div>
                <p className="text-[11px] opacity-75">
                  {lang === 'en' ? `Ch. ${ep.chapter}` : `Bab ${ep.chapter}`} · {ep.duration}
                </p>
                <h3 className="text-xs font-semibold leading-snug">{ep.title[lang]}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 5. AUDIO STUDIO ---------------- */
export const AudioPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const playTrack = (track: (typeof AUDIO_TRACKS)[number]) => {
    audioEngine.unlock();
    setPlayingId(track.id);
    if (track.type === 'ambience') {
      if (!audioEngine.bgmEnabled) audioEngine.toggleBgm();
      audioEngine.startAmbienceLoop();
      audioEngine.playBirdChirp();
    } else if (track.script) {
      audioEngine.speak(track.script[lang], lang);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 pb-24 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CFE2F0] pb-4">
        <div>
          <p className="text-xs font-medium text-[#3B82B8]">
            {lang === 'en' ? 'Narration & Pronunciation Studio' : 'Studio Narasi & Sebutan'}
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
            {lang === 'en' ? 'Audio' : 'Audio'}
          </h1>
        </div>
        <CikguSaraAvatar size="sm" speaking={Boolean(playingId)} />
      </div>

      <div className="space-y-3">
        {AUDIO_TRACKS.map((track) => (
          <div
            key={track.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#CFE2F0] bg-white p-5 transition hover:border-[#3B82B8]"
          >
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => playTrack(track)}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0B1D3A] text-[#E0BF5A] transition hover:bg-[#163C72]"
                aria-label="Play audio"
              >
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </button>
              <div>
                <h3 className="font-display text-xl font-bold text-[#0B1D3A]">
                  {track.title[lang]}
                </h3>
                <p className="text-xs text-[#3B82B8]">{track.subtitle[lang]}</p>
                {track.phonetic && (
                  <p className="mt-1 font-mono text-xs text-[#163C72]">{track.phonetic}</p>
                )}
              </div>
            </div>
            <span className="font-mono text-xs text-[#5B7FA4]">{track.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 6. PETA SEJARAH ---------------- */
export const PetaSejarahPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selected, setSelected] = useState(HISTORICAL_LOCATIONS[0]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pb-24 md:px-6">
      <div className="border-b border-[#CFE2F0] pb-4">
        <p className="text-xs font-medium text-[#3B82B8]">
          {lang === 'en' ? 'Interactive Malay Archipelago Map' : 'Peta Interaktif Kepulauan Melayu'}
        </p>
        <h1 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
          {lang === 'en' ? 'Historical Map' : 'Peta Sejarah'}
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Stylized SVG Nusantara Map */}
        <div className="relative overflow-hidden rounded-3xl border border-[#8CC4E8]/60 bg-gradient-to-br from-[#0F2F5C] via-[#1C4D87] to-[#3B82B8] p-4 shadow-xl lg:col-span-8">
          <svg viewBox="0 0 100 85" className="h-[380px] w-full md:h-[430px]">
            {/* Subtle compass grid */}
            <g stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="0.25">
              {[20, 40, 60, 80].map((v) => (
                <React.Fragment key={v}>
                  <line x1={v} y1="0" x2={v} y2="85" />
                  <line x1="0" y1={v} x2="100" y2={v} />
                </React.Fragment>
              ))}
            </g>
            {/* Stylized land silhouettes: Peninsula, Sumatra, Borneo, Java */}
            <path
              d="M25,18 L34,15 L41,28 L44,44 L39,49 L32,43 L27,30 Z"
              fill="#E7DFC6"
              stroke="#C8A238"
              strokeWidth="0.5"
            />
            <path
              d="M14,32 L26,42 L44,64 L49,71 L41,72 L24,54 L11,38 Z"
              fill="#E2D9BE"
              stroke="#C8A238"
              strokeWidth="0.5"
            />
            <path
              d="M57,26 L75,20 L88,33 L83,56 L62,58 L54,42 Z"
              fill="#E7DFC6"
              stroke="#C8A238"
              strokeWidth="0.5"
            />
            <path
              d="M49,74 L78,73 L85,78 L52,80 Z"
              fill="#DDD2B5"
              stroke="#C8A238"
              strokeWidth="0.5"
            />
            {/* Sea route arcs */}
            <path
              d="M42,66 Q45,56 36,45 T42,34 Q58,31 72,31"
              fill="none"
              stroke="#E0BF5A"
              strokeWidth="0.7"
              strokeDasharray="2 1.5"
            />
            {/* Interactive Location Pins */}
            {HISTORICAL_LOCATIONS.map((loc) => {
              const active = loc.id === selected.id;
              return (
                <g
                  key={loc.id}
                  onClick={() => {
                    audioEngine.playClick();
                    setSelected(loc);
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r={active ? 3.1 : 2.1}
                    fill={active ? '#E0BF5A' : '#FFFFFF'}
                    stroke="#0B1D3A"
                    strokeWidth="0.7"
                  />
                  {active && (
                    <circle
                      cx={loc.x}
                      cy={loc.y}
                      r="5.2"
                      fill="none"
                      stroke="#E0BF5A"
                      strokeWidth="0.5"
                    />
                  )}
                </g>
              );
            })}
          </svg>
          <div className="mt-2 flex flex-wrap gap-2">
            {HISTORICAL_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setSelected(loc);
                }}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  loc.id === selected.id
                    ? 'bg-[#E0BF5A] text-[#0B1D3A]'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {loc.name.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#3B82B8]">
              <MapPin className="h-4 w-4 text-[#C8A238]" />
              <span>{selected.era[lang]} · {selected.year}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1D3A]">
              {selected.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1A3558]">{selected.summary[lang]}</p>
            <div className="mt-4 rounded-xl bg-[#EAF3FA] p-4">
              <p className="text-[11px] font-semibold text-[#3B82B8]">
                {lang === 'en' ? 'Key Evidence / Artefact' : 'Bukti / Artifak Utama'}
              </p>
              <p className="mt-1 text-sm font-medium text-[#0B1D3A]">{selected.artifact[lang]}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              audioEngine.speak(`${selected.name}. ${selected.summary[lang]}`, lang);
            }}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#163C72] py-2.5 text-xs font-semibold text-white hover:bg-[#0B1D3A]"
          >
            <Volume2 className="h-4 w-4" />
            {lang === 'en' ? 'Hear Location Story' : 'Dengar Kisah Lokasi'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 7. KUIZ BAB (Bab 1, 2, 3, 4) ---------------- */
export const KuizPage: React.FC<{ lang: Language; initialChapter?: 1 | 2 | 3 | 4 }> = ({
  lang,
  initialChapter = 1,
}) => {
  const [chapter, setChapter] = useState<1 | 2 | 3 | 4>(initialChapter);
  const [qIdx, setQIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = QUIZ_QUESTIONS.filter((q) => q.chapter === chapter);
  const q = questions[qIdx];

  const handleSwitchChapter = (ch: 1 | 2 | 3 | 4) => {
    audioEngine.playClick();
    setChapter(ch);
    setQIdx(0);
    setChosen(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelect = (idx: number) => {
    if (chosen !== null) return;
    setChosen(idx);
    if (idx === q.correctIndex) {
      audioEngine.playSuccess();
      setScore((s) => s + 1);
    } else {
      audioEngine.playWrong();
    }
  };

  const handleNext = () => {
    audioEngine.playClick();
    if (qIdx < questions.length - 1) {
      setQIdx((i) => i + 1);
      setChosen(null);
    } else {
      setFinished(true);
      audioEngine.playSuccess();
      try {
        const key = `nadi_quiz_best_${chapter}`;
        const prev = Number(localStorage.getItem(key) || 0);
        if (score > prev) localStorage.setItem(key, String(score));
      } catch {
        // ignore storage errors
      }
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 pb-24 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#CFE2F0] pb-4">
        <div>
          <p className="text-xs font-medium text-[#3B82B8]">
            {lang === 'en' ? 'Interactive Chapter Assessments' : 'Penilaian Interaktif Mengikut Bab'}
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
            {lang === 'en' ? 'Chapter Quizzes' : 'Kuiz Bab'}
          </h1>
        </div>
        <div className="flex gap-1.5 rounded-lg bg-[#E3EEF7] p-1">
          {([1, 2, 3, 4] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => handleSwitchChapter(c)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                chapter === c ? 'bg-[#0B1D3A] text-[#E0BF5A]' : 'text-[#123261] hover:bg-white'
              }`}
            >
              {lang === 'en' ? `Ch. ${c}` : `Bab ${c}`}
            </button>
          ))}
        </div>
      </div>

      {!finished ? (
        <div className="rounded-3xl border border-[#CFE2F0] bg-white p-6 shadow-sm md:p-8">
          <div className="flex items-center justify-between text-xs text-[#3B82B8] tabular-nums">
            <span>
              {lang === 'en' ? `Chapter ${chapter}` : `Bab ${chapter}`} · {lang === 'en' ? 'Question' : 'Soalan'} {qIdx + 1}/{questions.length}
            </span>
            <span>{lang === 'en' ? 'Score' : 'Skor'}: {score}</span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-[#0B1D3A] md:text-3xl">
            {q.question[lang]}
          </h2>

          <div className="mt-6 space-y-3">
            {q.options.map((opt, idx) => {
              const isSelected = chosen === idx;
              const isCorrect = idx === q.correctIndex;
              let cls =
                'border-[#CFE2F0] bg-[#F6FAFD] text-[#0B1D3A] hover:border-[#3B82B8] hover:bg-[#E7F2FA]';
              if (chosen !== null) {
                if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                else if (isSelected) cls = 'border-red-400 bg-red-50 text-red-900';
                else cls = 'border-[#E5EEF6] bg-white text-[#7A94AE]';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition ${cls}`}
                >
                  <span>{opt[lang]}</span>
                  {chosen !== null && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
                  {chosen !== null && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-500" />}
                </button>
              );
            })}
          </div>

          {chosen !== null && (
            <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-[#EAF3FA] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <CikguSaraAvatar size="sm" />
                <p className="text-xs leading-relaxed text-[#123261]">{q.explanation[lang]}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0B1D3A] px-5 py-2.5 text-xs font-semibold text-[#E0BF5A] hover:bg-[#163C72]"
              >
                <span>
                  {qIdx < questions.length - 1
                    ? lang === 'en' ? 'Next' : 'Seterusnya'
                    : lang === 'en' ? 'See Results' : 'Lihat Keputusan'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#CFE2F0] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex justify-center">
            <CikguSaraAvatar size="md" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#0B1D3A]">
            {lang === 'en' ? `Chapter ${chapter} Completed!` : `Tahniah! Kuiz Bab ${chapter} Selesai`}
          </h2>
          <p className="mt-2 font-mono text-2xl font-bold text-[#163C72] tabular-nums">
            {score} / {questions.length}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#355A82]">
            {score === questions.length
              ? lang === 'en'
                ? 'Outstanding mastery! You answered every question correctly.'
                : 'Cemerlang sekali! Anda berjaya menjawab semua soalan dengan tepat.'
              : lang === 'en'
                ? 'Great effort! Review the infographic notes and try again to achieve a perfect score.'
                : 'Usaha yang sangat baik! Semak Nota Infografik dan cuba lagi untuk skor penuh.'}
          </p>
          <button
            type="button"
            onClick={() => handleSwitchChapter(chapter)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C8A238] px-6 py-2.5 text-xs font-semibold text-[#0B1D3A] hover:bg-[#E0BF5A]"
          >
            <RotateCcw className="h-4 w-4" />
            {lang === 'en' ? 'Try Again' : 'Cuba Semula'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 8. BAB 3 & BAB 4 ---------------- */
export const Bab3Page: React.FC<{ lang: Language; onOpenQuiz: (ch: 1 | 2 | 3 | 4) => void }> = ({
  lang,
  onOpenQuiz,
}) => (
  <div className="mx-auto max-w-6xl space-y-6 px-4 pb-24 md:px-6">
    <div className="relative overflow-hidden rounded-3xl bg-[#0B1D3A] shadow-xl">
      <img
        src={IMAGES.manuscript}
        alt="Bab 3 Membaca Kritis"
        referrerPolicy="no-referrer"
        className="h-64 w-full object-cover md:h-80"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/95 via-[#0B1D3A]/45 to-transparent" />
      <HeritageAtmosphere variant="subtle" showPalms={true} />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
        <p className="text-xs font-medium text-[#E0BF5A]">
          {lang === 'en' ? 'Chapter 3 · Critical & Analytical Reading' : 'Bab 3 · Membaca secara Kritis dan Analitis'}
        </p>
        <h1 className="font-display text-3xl font-bold md:text-5xl">
          {lang === 'en' ? 'The Art of Reading Manuscripts & Texts' : 'Seni Membaca Kritis & Analitis'}
        </h1>
      </div>
    </div>

    <div className="grid gap-5 md:grid-cols-3">
      {[
        {
          title: { ms: 'Skimming & Scanning', en: 'Skimming & Scanning' },
          body: {
            ms: 'Skimming untuk menangkap gagasan utama secara pantas; scanning untuk mengesan tarikh, nama, atau fakta spesifik.',
            en: 'Skimming captures main themes quickly; scanning pinpoints specific names, dates, and facts.',
          },
        },
        {
          title: { ms: 'Strategi SQ3R', en: 'SQ3R Strategy' },
          body: {
            ms: 'Survey (Tinjau), Question (Soal), Read (Baca), Recite (Sebut semula), dan Review (Semak) membantu kefahaman mendalam.',
            en: 'Survey, Question, Read, Recite, and Review reinforce deep reading comprehension.',
          },
        },
        {
          title: { ms: 'Fakta vs Pendapat', en: 'Fact vs Opinion' },
          body: {
            ms: 'Fakta disokong bukti sahih dan boleh diuji, manakala pendapat mencerminkan pandangan atau tafsiran peribadi penulis.',
            en: 'Facts are verifiable with evidence, whereas opinions express subjective interpretation.',
          },
        },
      ].map((card) => (
        <div key={card.title.ms} className="rounded-2xl border border-[#CFE2F0] bg-white p-6">
          <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">{card.title[lang]}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#27466D]">{card.body[lang]}</p>
        </div>
      ))}
    </div>

    <div className="flex justify-end">
      <button
        type="button"
        onClick={() => {
          audioEngine.playClick();
          onOpenQuiz(3);
        }}
        className="flex items-center gap-2 rounded-full bg-[#C8A238] px-5 py-2.5 text-xs font-semibold text-[#0B1D3A] hover:bg-[#E0BF5A]"
      >
        <span>{lang === 'en' ? 'Take Chapter 3 Quiz' : 'Jawab Kuiz Bab 3'}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  </div>
);

export const Bab4Page: React.FC<{ lang: Language; onOpenQuiz: (ch: 1 | 2 | 3 | 4) => void }> = ({
  lang,
  onOpenQuiz,
}) => (
  <div className="mx-auto max-w-6xl space-y-6 px-4 pb-24 md:px-6">
    <div className="relative overflow-hidden rounded-3xl bg-[#0B1D3A] shadow-xl">
      <img
        src={IMAGES.moden}
        alt="Bab 4 Menulis Esei"
        referrerPolicy="no-referrer"
        className="h-64 w-full object-cover md:h-80"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/95 via-[#0B1D3A]/45 to-transparent" />
      <HeritageAtmosphere variant="subtle" showPalms={true} />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
        <p className="text-xs font-medium text-[#E0BF5A]">
          {lang === 'en' ? 'Chapter 4 · Essay Writing Mastery' : 'Bab 4 · Penulisan Esei STPM'}
        </p>
        <h1 className="font-display text-3xl font-bold md:text-5xl">
          {lang === 'en' ? 'Cohesive & Persuasive Essays' : 'Menulis Esei Berformat & Tidak Berformat'}
        </h1>
      </div>
    </div>

    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 space-y-3">
        <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">
          {lang === 'en' ? 'Winning STPM Paragraph Formula' : 'Formula Perenggan Isi STPM'}
        </h3>
        <p className="text-sm leading-relaxed text-[#27466D]">
          {lang === 'en'
            ? 'Every strong body paragraph combines: (1) Topic Sentence, (2) Elaboration/Reason, (3) Concrete Example, and (4) Concluding Link.'
            : 'Setiap perenggan isi yang matang mengandungi: (1) Ayat Topik, (2) Ayat Huraian/Sebab, (3) Contoh Konkrit, dan (4) Ayat Penegas.'}
        </p>
      </div>
      <div className="rounded-2xl border border-[#CFE2F0] bg-white p-6 space-y-3">
        <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">
          {lang === 'en' ? 'Discourse Markers (Penanda Wacana)' : 'Penanda Wacana Pilihan'}
        </h3>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-[#163C72]">
          {['Selain itu,', 'Sehubungan dengan itu,', 'Walau bagaimanapun,', 'Umpamanya,', 'Tuntasnya,'].map(
            (m) => (
              <span key={m} className="rounded-lg bg-[#E7F2FA] px-3 py-1.5">
                {m}
              </span>
            ),
          )}
        </div>
      </div>
    </div>

    <div className="flex justify-end">
      <button
        type="button"
        onClick={() => {
          audioEngine.playClick();
          onOpenQuiz(4);
        }}
        className="flex items-center gap-2 rounded-full bg-[#C8A238] px-5 py-2.5 text-xs font-semibold text-[#0B1D3A] hover:bg-[#E0BF5A]"
      >
        <span>{lang === 'en' ? 'Take Chapter 4 Quiz' : 'Jawab Kuiz Bab 4'}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  </div>
);

/* ---------------- 9. HUBUNGI KAMI / CONTACT US (Matching user's reference image!) ---------------- */
export const ContactUsPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    audioEngine.playSuccess();
    setSubmitted(true);
    try {
      const saved = JSON.parse(localStorage.getItem('nadi_messages') || '[]');
      saved.push({ name, email, message, at: new Date().toISOString() });
      localStorage.setItem('nadi_messages', JSON.stringify(saved));
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-2 md:px-6">
      {/* Light sky-blue outer backdrop matching the user's attached reference picture */}
      <div className="relative overflow-hidden rounded-3xl bg-[#B3D2E8] p-6 md:p-12 shadow-lg">
        {/* Decorative background floating shapes matching screenshot */}
        <span className="pointer-events-none absolute top-10 left-8 h-4 w-4 rounded-full border-2 border-white/70" />
        <span className="pointer-events-none absolute bottom-12 left-10 h-3 w-3 rounded-full bg-white/60" />
        <span className="pointer-events-none absolute top-14 right-10 text-2xl font-bold text-white/70">×</span>
        <span className="pointer-events-none absolute bottom-14 right-14 h-5 w-5 rounded-md border-2 border-white/60 rotate-12" />

        {/* Browser Window Card */}
        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl">
          {/* Deep Royal Blue Top Chrome Bar */}
          <div className="flex items-center justify-end gap-2 bg-[#2B4E8A] px-5 py-3">
            <span className="h-1.5 w-8 rounded-full bg-white/35" />
            <span className="h-1.5 w-8 rounded-full bg-white/35" />
            <span className="h-1.5 w-8 rounded-full bg-white/35" />
            <span className="h-1.5 w-8 rounded-full bg-white/35" />
          </div>

          <div className="grid items-center md:grid-cols-12">
            {/* Left Form Column */}
            <div className="p-8 md:col-span-6 md:p-10">
              <h1 className="text-3xl font-bold tracking-tight text-[#1E2E47] md:text-4xl">
                {lang === 'en' ? 'Contact us' : 'Hubungi kami'}
              </h1>

              {submitted ? (
                <div className="mt-6 rounded-2xl bg-[#E7F4FA] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#00A8C6]" />
                  <h2 className="mt-3 text-lg font-bold text-[#1E2E47]">
                    {lang === 'en' ? 'Message Sent!' : 'Mesej Berjaya Dihantar!'}
                  </h2>
                  <p className="mt-1 text-xs text-[#3B5578]">
                    {lang === 'en'
                      ? `Thank you, ${name}. We appreciate your feedback on Nadi Bahasa.`
                      : `Terima kasih, ${name}. Maklum balas anda tentang Nadi Bahasa amat dihargai.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-4 rounded-full bg-[#00A8C6] px-6 py-2 text-xs font-semibold text-white hover:bg-[#008FA8]"
                  >
                    {lang === 'en' ? 'Send Another' : 'Hantar Mesej Lain'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="flex items-center gap-3 rounded-full bg-[#EEF3F8] px-4 py-3">
                    <User className="h-4 w-4 text-[#7D92A8]" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'en' ? 'Name' : 'Nama'}
                      className="w-full bg-transparent text-sm text-[#1E2E47] placeholder-[#899CB0] outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 rounded-full bg-[#EEF3F8] px-4 py-3">
                    <Mail className="h-4 w-4 text-[#7D92A8]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={lang === 'en' ? 'Email' : 'E-mel'}
                      className="w-full bg-transparent text-sm text-[#1E2E47] placeholder-[#899CB0] outline-none"
                    />
                  </div>

                  <div className="flex items-start gap-3 rounded-3xl bg-[#EEF3F8] px-4 py-3.5">
                    <MessageSquare className="mt-0.5 h-4 w-4 text-[#7D92A8]" />
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={lang === 'en' ? 'Message' : 'Mesej'}
                      className="w-full resize-none bg-transparent text-sm text-[#1E2E47] placeholder-[#899CB0] outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#00A8C6] py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#008FA8]"
                  >
                    {lang === 'en' ? 'Send Message' : 'Hantar Mesej'}
                  </button>
                </form>
              )}
            </div>

            {/* Right Illustration Column with diagonal soft-blue backdrop matching reference */}
            <div className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF3FA] to-[#DCECF7] p-8 md:col-span-6 md:min-h-[420px]">
              <div
                className="pointer-events-none absolute -left-16 inset-y-0 w-24 bg-white"
                style={{ transform: 'skewX(-12deg)' }}
              />
              <svg viewBox="0 0 320 280" className="relative z-10 w-full max-w-[300px] animate-float">
                {/* Floating phone bubble */}
                <circle cx="88" cy="52" r="20" fill="#FFFFFF" />
                <path
                  d="M82 46 C82 54, 88 60, 96 60"
                  stroke="#E5CF4C"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Floating message bubble */}
                <rect x="208" y="64" width="32" height="24" rx="8" fill="#FFFFFF" />
                <line x1="216" y1="73" x2="232" y2="73" stroke="#E5CF4C" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="216" y1="80" x2="226" y2="80" stroke="#E5CF4C" strokeWidth="2.5" strokeLinecap="round" />
                {/* Decorative squiggle */}
                <path d="M235 162 Q250 150 264 162 T290 162" stroke="#1E2E47" strokeWidth="2" fill="none" opacity="0.65" />
                {/* Person on skateboard holding large envelope */}
                {/* Ground line */}
                <line x1="50" y1="252" x2="270" y2="252" stroke="#1E2E47" strokeWidth="2" strokeLinecap="round" />
                {/* Skateboard */}
                <rect x="92" y="228" width="128" height="10" rx="5" fill="#FFFFFF" stroke="#1E2E47" strokeWidth="2" />
                <circle cx="118" cy="245" r="6" fill="#0B1D3A" />
                <circle cx="194" cy="245" r="6" fill="#0B1D3A" />
                {/* Legs */}
                <path d="M168 148 L152 204 L148 228" stroke="#1E2E47" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" opacity="0.08" />
                <path d="M158 145 L146 226 H166 L178 145 Z" fill="#FFFFFF" stroke="#1E2E47" strokeWidth="2" />
                <path d="M182 145 L218 192 L244 176 L252 190 L214 218 L170 162 Z" fill="#FFFFFF" stroke="#1E2E47" strokeWidth="2" />
                {/* Shoes */}
                <path d="M132 228 H164 L164 216 L142 216 Z" fill="#0B1D3A" />
                <path d="M242 174 L256 168 L266 196 L250 202 Z" fill="#0B1D3A" />
                {/* Shirt */}
                <path d="M152 96 L186 92 L198 142 L152 148 Z" fill="#F2C94C" stroke="#1E2E47" strokeWidth="2" />
                {/* Head */}
                <circle cx="170" cy="74" r="13" fill="#FFFFFF" stroke="#1E2E47" strokeWidth="2" />
                <path d="M160 66 Q170 54 182 66 Z" fill="#0B1D3A" />
                <circle cx="166" cy="73" r="1.5" fill="#0B1D3A" />
                <circle cx="174" cy="73" r="1.5" fill="#0B1D3A" />
                {/* Large Envelope */}
                <g transform="rotate(-10 130 136)">
                  <rect x="82" y="108" width="96" height="62" rx="4" fill="#FFFFFF" stroke="#1E2E47" strokeWidth="2.2" />
                  <path d="M82 108 L130 144 L178 108" fill="none" stroke="#1E2E47" strokeWidth="2" />
                  <line x1="82" y1="170" x2="118" y2="136" stroke="#1E2E47" strokeWidth="1.4" opacity="0.6" />
                  <line x1="178" y1="170" x2="142" y2="136" stroke="#1E2E47" strokeWidth="1.4" opacity="0.6" />
                </g>
                {/* Arms hugging envelope */}
                <path d="M180 120 Q168 140 156 144" stroke="#1E2E47" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Credits strip */}
        <p className="mt-6 text-center text-xs font-medium text-[#123261]">
          Nadi Bahasa · {lang === 'en' ? 'Created by' : 'Disediakan oleh'} PREMILA A/P MURUGAN · STPM Bahasa Melayu
        </p>
      </div>
    </div>
  );
};
