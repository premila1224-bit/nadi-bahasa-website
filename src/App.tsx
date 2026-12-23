import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Headphones,
  Layers,
  Mail,
  Map as MapIcon,
  Play,
  Sparkles,
  Volume2,
  Award,
  Globe,
  Menu,
  X,
} from 'lucide-react';
import { IMAGES } from './data/syllabus';
import { audioEngine } from './lib/audioEngine';
import type { Language, PageId } from './types';
import { AudioControlBar } from './components/AudioControlBar';
import { Bab1Page } from './components/Bab1Page';
import { Bab2Page } from './components/Bab2Page';
import { CikguSaraAvatar, CikguSaraDrawer } from './components/CikguSaraAssistant';
import { CloudZoomReveal } from './components/CloudZoomReveal';
import { HeritageAtmosphere } from './components/HeritageAtmosphere';
import {
  AudioPage,
  Bab3Page,
  Bab4Page,
  ContactUsPage,
  GaleriPage,
  KuizPage,
  NotaInfografikPage,
  PetaSejarahPage,
  VideoPage,
  WajibIngatPage,
} from './components/MenuPages';

const PAGE_META: Record<
  PageId,
  {
    label: { ms: string; en: string };
    introTitle: { ms: string; en: string };
    introSub: { ms: string; en: string };
    narration: { ms: string; en: string };
  }
> = {
  kandungan: {
    label: { ms: 'Kandungan', en: 'Home' },
    introTitle: { ms: 'Nadi Bahasa', en: 'Nadi Bahasa' },
    introSub: {
      ms: 'Menelusuri akar, menyemai warisan, menghidupkan bahasa.',
      en: 'Tracing our roots, nurturing heritage, keeping language alive.',
    },
    narration: {
      ms: 'Assalamualaikum dan salam sejahtera! Saya Cikgu Sara. Selamat datang ke Nadi Bahasa: menelusuri akar, menyemai warisan, menghidupkan bahasa. Mari kita pelajari STPM Bahasa Melayu Penggal 1 dengan penuh rasa bangga terhadap warisan Melayu!',
      en: 'Greetings and welcome! I am Cikgu Sara. Welcome to Nadi Bahasa: tracing our roots, nurturing heritage, keeping language alive. Let us explore STPM Bahasa Melayu Semester 1 together!',
    },
  },
  bab1: {
    label: { ms: 'Bab 1', en: 'Ch. 1' },
    introTitle: { ms: 'Sejarah Bahasa Melayu', en: 'History of Bahasa Melayu' },
    introSub: {
      ms: 'Dari rumpun Austronesia, Srivijaya, Melaka hingga ke era moden.',
      en: 'From Austronesian roots through Srivijaya, Melaka, and modern Malaysia.',
    },
    narration: {
      ms: 'Kita kini memasuki Bab 1! Lihatlah bagaimana Bahasa Melayu berkembang dari Srivijaya hingga ke zaman moden.',
      en: 'Welcome to Chapter 1! Discover how Bahasa Melayu evolved from Srivijaya to the modern era.',
    },
  },
  bab2: {
    label: { ms: 'Bab 2', en: 'Ch. 2' },
    introTitle: { ms: 'Misteri Penghasilan Bunyi Bahasa', en: 'Mystery of Speech Sounds' },
    introSub: {
      ms: 'Terokai 20 organ pertuturan dalam model 3D interaktif.',
      en: 'Explore 20 human speech organs in an interactive 3D vocal tract.',
    },
    narration: {
      ms: 'Selamat datang ke Bab 2: Fonologi! Putar model tiga dimensi rongga mulut dan klik mana-mana daripada dua puluh organ pertuturan.',
      en: 'Welcome to Chapter 2: Phonology! Rotate the 3D vocal tract and click any of the twenty speech organs.',
    },
  },
  bab3: {
    label: { ms: 'Bab 3', en: 'Ch. 3' },
    introTitle: { ms: 'Membaca secara Kritis', en: 'Critical Reading' },
    introSub: {
      ms: 'Menilai hujah, fakta dan pendapat dalam teks akademik.',
      en: 'Evaluating evidence, facts, and opinions across academic texts.',
    },
    narration: {
      ms: 'Selamat datang ke Bab 3! Mari kita kuasai teknik skimming, scanning, dan SQ3R.',
      en: 'Welcome to Chapter 3! Let us master skimming, scanning, and SQ3R reading methods.',
    },
  },
  bab4: {
    label: { ms: 'Bab 4', en: 'Ch. 4' },
    introTitle: { ms: 'Penulisan Esei', en: 'Essay Writing' },
    introSub: {
      ms: 'Kohesi, koheren, dan perenggan matang STPM.',
      en: 'Cohesion, coherence, and mature STPM essay structure.',
    },
    narration: {
      ms: 'Selamat datang ke Bab 4! Susun hujah anda dengan kohesi dan penanda wacana yang mantap.',
      en: 'Welcome to Chapter 4! Structure your arguments with strong cohesion and discourse markers.',
    },
  },
  nota: {
    label: { ms: 'Nota Infografik', en: 'Infographics' },
    introTitle: { ms: 'Nota Infografik', en: 'Infographic Notes' },
    introSub: { ms: 'Peta minda visual untuk keempat-empat bab.', en: 'Visual mind maps for all four chapters.' },
    narration: {
      ms: 'Ini ialah ruangan Nota Infografik. Pilih mana-mana bab untuk melihat peta minda ringkas.',
      en: 'Here are your Infographic Notes. Choose any chapter to explore its visual mind map.',
    },
  },
  wajib_ingat: {
    label: { ms: 'Wajib Ingat', en: 'Flashcards' },
    introTitle: { ms: 'Wajib Ingat', en: 'Must Remember' },
    introSub: { ms: 'Kad imbas peperiksaan dan nota peringatan.', en: 'Exam flashcards and study reminders.' },
    narration: {
      ms: 'Klik mana-mana kad imbas untuk membuka definisi dan contoh penting STPM.',
      en: 'Click any flashcard to flip and review key STPM definitions and examples.',
    },
  },
  galeri: {
    label: { ms: 'Galeri', en: 'Gallery' },
    introTitle: { ms: 'Galeri 3D Warisan', en: '3D Heritage Gallery' },
    introSub: { ms: 'Batu Bersurat, Manuskrip Jawi, Rumah Kutai & Keris.', en: 'Inscriptions, manuscripts, timber architecture & keris.' },
    narration: {
      ms: 'Selamat datang ke Galeri 3D! Putar Batu Bersurat dan objek warisan Melayu dari setiap sudut.',
      en: 'Welcome to the 3D Gallery! Orbit ancient inscriptions and Malay heritage artifacts in 360 degrees.',
    },
  },
  video: {
    label: { ms: 'Video', en: 'Video' },
    introTitle: { ms: 'Episod Dokumentari', en: 'Documentary Episodes' },
    introSub: { ms: 'Tonton dan dengar kisah sejarah serta fonologi.', en: 'Watch and listen to history and phonology episodes.' },
    narration: {
      ms: 'Pilih mana-mana episod dokumentari untuk menonton sambil mendengar penerangan saya.',
      en: 'Select any documentary episode to watch and listen to my narration.',
    },
  },
  audio: {
    label: { ms: 'Audio', en: 'Audio' },
    introTitle: { ms: 'Studio Audio Warisan', en: 'Heritage Audio Studio' },
    introSub: { ms: 'Narasi Cikgu Sara, sebutan fonologi & suasana kampung.', en: 'Narration, pronunciation demos, and village ambience.' },
    narration: {
      ms: 'Di sini anda boleh mendengar sebutan enam vokal, tiga diftong, dan suasana kampung Melayu.',
      en: 'Listen to all six Malay vowels, three diphthongs, and traditional village soundscapes.',
    },
  },
  peta: {
    label: { ms: 'Peta Sejarah', en: 'Historical Map' },
    introTitle: { ms: 'Peta Sejarah Nusantara', en: 'Archipelago Historical Map' },
    introSub: { ms: 'Jejak Srivijaya, Melaka, Terengganu, dan Johor-Riau.', en: 'Trace Srivijaya, Melaka, Terengganu, and Johor-Riau.' },
    narration: {
      ms: 'Klik mana-mana penanda lokasi pada peta untuk mengetahui bukti sejarah bahasa Melayu di sana.',
      en: 'Click any map marker to discover the historical linguistic evidence at that site.',
    },
  },
  kuiz: {
    label: { ms: 'Kuiz Bab', en: 'Quizzes' },
    introTitle: { ms: 'Kuiz Interaktif Bab 1–4', en: 'Interactive Chapter Quizzes' },
    introSub: { ms: 'Uji kefahaman anda dengan maklum balas segera.', en: 'Test your knowledge with instant feedback.' },
    narration: {
      ms: 'Pilih bab yang ingin diuji. Saya sedia membantu menerangkan jawapan anda!',
      en: 'Pick a chapter quiz to begin. I am here to explain every answer!',
    },
  },
  hubungi: {
    label: { ms: 'Hubungi', en: 'Contact' },
    introTitle: { ms: 'Hubungi Kami', en: 'Contact Us' },
    introSub: { ms: 'Kongsi pertanyaan atau cadangan anda.', en: 'Share your questions or feedback with us.' },
    narration: {
      ms: 'Terima kasih kerana mengunjungi Nadi Bahasa! Hantarkan mesej anda melalui borang di sini.',
      en: 'Thank you for visiting Nadi Bahasa! Send us a message using the form here.',
    },
  },
};

export default function App() {
  const [page, setPage] = useState<PageId>('kandungan');
  const [lang, setLang] = useState<Language>('ms');
  const [revealKey, setRevealKey] = useState('kandungan-0');
  const [quizChapter, setQuizChapter] = useState<1 | 2 | 3 | 4>(1);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customNarration, setCustomNarration] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  React.useEffect(() => {
    return audioEngine.onSpeakingChange((val) => setIsSpeaking(val));
  }, []);

  const currentMeta = PAGE_META[page];
  const activeNarration = customNarration ?? currentMeta.narration[lang];

  const navigate = (next: PageId, qCh?: 1 | 2 | 3 | 4) => {
    audioEngine.playClick();
    if (qCh) setQuizChapter(qCh);
    setCustomNarration(null);
    setPage(next);
    setRevealKey(`${next}-${Date.now()}`);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const primaryNav: PageId[] = [
    'kandungan',
    'nota',
    'wajib_ingat',
    'galeri',
    'video',
    'audio',
    'peta',
    'kuiz',
    'hubungi',
  ];

  return (
    <div className="min-h-screen bg-[#F3F8FC] text-[#0B1D3A]">
      {/* Cloud Zoom-Out Reveal opening transition on every page switch */}
      <CloudZoomReveal
        triggerKey={revealKey}
        chapterLabel={currentMeta.label[lang]}
        title={currentMeta.introTitle[lang]}
        subtitle={currentMeta.introSub[lang]}
        lang={lang}
      />

      {/* Clean Single-Row Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#D2E4F2] bg-white/95 shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <button
            type="button"
            onClick={() => navigate('kandungan')}
            className="whitespace-nowrap shrink-0 font-display text-2xl font-bold tracking-tight text-[#0B1D3A]"
          >
            Nadi Bahasa
          </button>

          <nav className="hidden items-center gap-4 text-xs font-semibold text-[#23456D] xl:flex">
            {primaryNav.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`whitespace-nowrap shrink-0 border-b-2 pb-1 transition ${
                  page === id
                    ? 'border-[#C8A238] text-[#0B1D3A]'
                    : 'border-transparent hover:border-[#8CC4E8] hover:text-[#0B1D3A]'
                }`}
              >
                {PAGE_META[id].label[lang]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* Dwibahasa BM / EN switcher */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setLang((l) => (l === 'ms' ? 'en' : 'ms'));
              }}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#E7F2FA] px-3 py-1.5 text-xs font-semibold text-[#0B1D3A] transition hover:bg-[#D2E6F5]"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5 text-[#1A4785]" />
              <span>{lang === 'ms' ? 'BM · EN' : 'EN · BM'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setMobileMenuOpen((o) => !o);
              }}
              className="rounded-lg p-2 text-[#0B1D3A] hover:bg-[#E7F2FA] xl:hidden"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="grid grid-cols-2 gap-1.5 border-t border-[#D6E6F2] bg-white p-4 xl:hidden">
            {primaryNav.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`rounded-lg px-3 py-2 text-left text-xs font-semibold ${
                  page === id ? 'bg-[#0B1D3A] text-[#E0BF5A]' : 'bg-[#F3F8FC] text-[#123261]'
                }`}
              >
                {PAGE_META[id].label[lang]}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className={page === 'kandungan' ? '' : 'pt-8'}>
        {/* HOME / KANDUNGAN */}
        {page === 'kandungan' && (
          <div className="space-y-12 pb-28">
            {/* Hero Section with exact title, tagline, author, STPM & Penerbit + moving clouds, birds, pokok kelapa */}
            <section className="relative overflow-hidden bg-gradient-to-b from-[#0D2B5C] via-[#1C5594] to-[#6FB3E0]">
              <img
                src={IMAGES.hero}
                alt="Nadi Bahasa — Warisan Budaya Melayu"
                referrerPolicy="no-referrer"
                className="animate-zoom-reveal h-[560px] w-full object-cover md:h-[620px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/92 via-[#0B1D3A]/45 to-[#0D2B5C]/30" />
              <HeritageAtmosphere variant="hero" showPalms={true} />

              <div className="absolute inset-0 flex items-center justify-center px-6">
                <div className="mx-auto max-w-4xl text-center text-white">
                  <h1 className="font-display text-6xl font-bold tracking-tight text-white drop-shadow-[0_4px_18px_rgba(8,21,41,0.65)] md:text-8xl">
                    Nadi Bahasa
                  </h1>
                  <p className="mt-3 font-display text-xl italic text-[#F5E09B] drop-shadow md:text-3xl text-balance">
                    “Menelusuri akar, menyemai warisan, menghidupkan bahasa.”
                  </p>
                  <p className="mt-4 text-sm font-semibold tracking-wide text-white md:text-base">
                    by PREMILA A/P MURUGAN
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-[#CFE7FA] md:text-sm">
                    STPM BAHASA MELAYU
                  </p>
                  <p className="mt-2 text-xs text-[#E2EFFA]/95">
                    Penerbit: Choo Say Tee · Goay Teck Chong · Zainuddin Ahmad
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.unlock();
                        navigate('bab1');
                      }}
                      className="flex items-center gap-2 rounded-full bg-[#C8A238] px-6 py-3 text-sm font-semibold text-[#0B1D3A] shadow-lg transition hover:bg-[#E0BF5A]"
                    >
                      <span>{lang === 'en' ? 'Start Journey (Ch. 1)' : 'Mulakan Kembara (Bab 1)'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.unlock();
                        navigate('bab2');
                      }}
                      className="flex items-center gap-2 rounded-full border border-white/50 bg-[#0B1D3A]/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B1D3A]"
                    >
                      <Sparkles className="h-4 w-4 text-[#E0BF5A]" />
                      <span>{lang === 'en' ? 'Explore 3D Phonology' : 'Terokai Fonologi 3D'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Cikgu Sara Welcome Card */}
            <section className="mx-auto max-w-6xl px-4 md:px-6">
              <div className="flex flex-col items-center gap-6 rounded-3xl border border-[#C6DCEF] bg-white p-6 shadow-sm md:flex-row md:p-8">
                <CikguSaraAvatar size="lg" speaking={isSpeaking} />
                <div className="flex-1 text-center md:text-left">
                  <p className="text-xs font-semibold text-[#3B82B8]">
                    {lang === 'en' ? 'Your Storyteller & AI Guide' : 'Pencerita & Guru AI Anda'}
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-bold text-[#0B1D3A]">
                    {lang === 'en' ? 'Welcome, I am Cikgu Sara!' : 'Selamat Datang, Saya Cikgu Sara!'}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#27466D]">
                    {currentMeta.narration[lang]}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.unlock();
                        audioEngine.speak(currentMeta.narration[lang], lang);
                      }}
                      className="flex items-center gap-2 rounded-full bg-[#163C72] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B1D3A]"
                    >
                      <Volume2 className="h-4 w-4" />
                      {lang === 'en' ? 'Hear Welcome Story' : 'Dengar Ucapan Aluan'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        setTeacherOpen(true);
                      }}
                      className="rounded-full border border-[#3B82B8] px-5 py-2.5 text-xs font-semibold text-[#163C72] hover:bg-[#E7F2FA]"
                    >
                      {lang === 'en' ? 'Ask Cikgu Sara AI' : 'Tanya Cikgu Sara AI'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Four Chapters Showcase */}
            <section className="mx-auto max-w-6xl px-4 md:px-6">
              <div className="mb-6 flex items-end justify-between">
                <div>
                  <p className="text-xs font-medium text-[#3B82B8]">
                    {lang === 'en' ? 'STPM Semester 1 Curriculum' : 'Kandungan Utama STPM Penggal 1'}
                  </p>
                  <h2 className="font-display text-3xl font-bold text-[#0B1D3A] md:text-4xl">
                    {lang === 'en' ? 'Four Interactive Chapters' : 'Empat Bab Interaktif'}
                  </h2>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    id: 'bab1' as PageId,
                    num: '01',
                    img: IMAGES.kuno,
                    title: { ms: 'Sejarah Bahasa Melayu', en: 'History of Bahasa Melayu' },
                    sub: {
                      ms: 'Asal usul, Srivijaya, Melaka & era moden.',
                      en: 'Origins, Srivijaya, Melaka & modern era.',
                    },
                  },
                  {
                    id: 'bab2' as PageId,
                    num: '02',
                    img: IMAGES.hero,
                    title: { ms: 'Fonologi 3D', en: '3D Phonology' },
                    sub: {
                      ms: '20 organ pertuturan, 6 vokal, konsonan & diftong.',
                      en: '20 speech organs, 6 vowels, consonants & diphthongs.',
                    },
                  },
                  {
                    id: 'bab3' as PageId,
                    num: '03',
                    img: IMAGES.manuscript,
                    title: { ms: 'Membaca Kritis', en: 'Critical Reading' },
                    sub: {
                      ms: 'SQ3R, skimming, scanning, fakta & pendapat.',
                      en: 'SQ3R, skimming, scanning, facts & opinions.',
                    },
                  },
                  {
                    id: 'bab4' as PageId,
                    num: '04',
                    img: IMAGES.moden,
                    title: { ms: 'Menulis Esei', en: 'Essay Writing' },
                    sub: {
                      ms: 'Kohesi, koheren & perenggan matang STPM.',
                      en: 'Cohesion, coherence & STPM essay craft.',
                    },
                  },
                ].map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => navigate(ch.id)}
                    className="group overflow-hidden rounded-2xl border border-[#CFE2F0] bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-[#3B82B8]"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={ch.img}
                        alt={ch.title[lang]}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/75 to-transparent" />
                      <span className="absolute bottom-3 left-4 font-mono text-xs font-semibold text-[#E0BF5A]">
                        {lang === 'en' ? `Chapter ${ch.num}` : `Bab ${ch.num}`}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-xl font-bold text-[#0B1D3A]">
                        {ch.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs text-[#355A82]">{ch.sub[lang]}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Quick Access to all 8 Portal Menus */}
            <section className="mx-auto max-w-6xl px-4 md:px-6">
              <h2 className="font-display text-2xl font-bold text-[#0B1D3A] md:text-3xl">
                {lang === 'en' ? 'Explore Heritage Modules' : 'Terokai Ruangan Pembelajaran'}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { id: 'nota' as PageId, icon: Layers, name: PAGE_META.nota.label },
                  { id: 'wajib_ingat' as PageId, icon: BookOpen, name: PAGE_META.wajib_ingat.label },
                  { id: 'galeri' as PageId, icon: Compass, name: PAGE_META.galeri.label },
                  { id: 'video' as PageId, icon: Play, name: PAGE_META.video.label },
                  { id: 'audio' as PageId, icon: Headphones, name: PAGE_META.audio.label },
                  { id: 'peta' as PageId, icon: MapIcon, name: PAGE_META.peta.label },
                  { id: 'kuiz' as PageId, icon: Award, name: PAGE_META.kuiz.label },
                  { id: 'hubungi' as PageId, icon: Mail, name: PAGE_META.hubungi.label },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => navigate(m.id)}
                    className="flex items-center gap-3 rounded-xl border border-[#CFE2F0] bg-white px-4 py-3.5 text-left text-sm font-semibold text-[#0B1D3A] transition hover:border-[#3B82B8] hover:bg-[#EAF3FA]"
                  >
                    <m.icon className="h-4 w-4 text-[#163C72]" />
                    <span>{m.name[lang]}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {page === 'bab1' && (
          <Bab1Page
            lang={lang}
            onOpenQuiz={(ch) => navigate('kuiz', ch)}
            onNarrationChange={(text) => setCustomNarration(text)}
          />
        )}
        {page === 'bab2' && <Bab2Page lang={lang} onOpenQuiz={(ch) => navigate('kuiz', ch)} />}
        {page === 'bab3' && <Bab3Page lang={lang} onOpenQuiz={(ch) => navigate('kuiz', ch)} />}
        {page === 'bab4' && <Bab4Page lang={lang} onOpenQuiz={(ch) => navigate('kuiz', ch)} />}
        {page === 'nota' && <NotaInfografikPage lang={lang} />}
        {page === 'wajib_ingat' && <WajibIngatPage lang={lang} />}
        {page === 'galeri' && <GaleriPage lang={lang} />}
        {page === 'video' && <VideoPage lang={lang} />}
        {page === 'audio' && <AudioPage lang={lang} />}
        {page === 'peta' && <PetaSejarahPage lang={lang} />}
        {page === 'kuiz' && <KuizPage lang={lang} initialChapter={quizChapter} />}
        {page === 'hubungi' && <ContactUsPage lang={lang} />}
      </main>

      {/* Persistent Floating Cikgu Sara AI Teacher */}
      <CikguSaraDrawer
        lang={lang}
        chapterContext={currentMeta.label[lang]}
        isOpen={teacherOpen}
        onToggle={setTeacherOpen}
      />

      {/* Persistent Audio Engine Control Bar */}
      <AudioControlBar lang={lang} currentNarration={activeNarration} />
    </div>
  );
}
