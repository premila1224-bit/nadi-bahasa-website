export type Language = 'ms' | 'en';

export type PageId =
  | 'kandungan'
  | 'bab1'
  | 'bab2'
  | 'bab3'
  | 'bab4'
  | 'nota'
  | 'wajib_ingat'
  | 'galeri'
  | 'video'
  | 'audio'
  | 'peta'
  | 'kuiz'
  | 'hubungi';

export interface BilingualText {
  ms: string;
  en: string;
}

export interface QuizQuestion {
  id: string;
  chapter: 1 | 2 | 3 | 4;
  question: BilingualText;
  options: { ms: string; en: string }[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface Flashcard {
  id: string;
  chapter: 1 | 2 | 3 | 4;
  term: BilingualText;
  definition: BilingualText;
  example: BilingualText;
}

export interface HistoricalLocation {
  id: string;
  name: string;
  era: BilingualText;
  year: string;
  x: number;
  y: number;
  category: 'kuno' | 'klasik' | 'moden';
  artifact: BilingualText;
  summary: BilingualText;
}

export interface VideoEpisode {
  id: string;
  chapter: 1 | 2 | 3 | 4;
  title: BilingualText;
  duration: string;
  image: string;
  synopsis: BilingualText;
  keyPoints: BilingualText[];
  narration: BilingualText;
}

export interface AudioTrack {
  id: string;
  chapter: 1 | 2 | 3 | 4 | 'ambience';
  title: BilingualText;
  subtitle: BilingualText;
  duration: string;
  type: 'narration' | 'pronunciation' | 'ambience';
  script?: BilingualText;
  phonetic?: string;
}

export interface SpeechOrgan {
  id: string;
  name: string;
  nameEn: string;
  category: 'articulator' | 'point' | 'cavity' | 'glottal';
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  location: BilingualText;
  function: BilingualText;
  roleInSpeech: BilingualText;
  examples: string[];
}

export interface VowelData {
  symbol: string;
  name: BilingualText;
  height: 'high' | 'mid' | 'low';
  backness: 'front' | 'central' | 'back';
  lipRounding: BilingualText;
  tongueTarget: { x: number; y: number };
  jawOpen: number;
  chartX: number;
  chartY: number;
  examples: string[];
  explanation: BilingualText;
  formant: [number, number];
}

export interface ConsonantData {
  symbol: string;
  label: string;
  place: 'Dwibibir' | 'Gusi' | 'Lelangit keras' | 'Lelangit lembut' | 'Glotis' | 'Pinjaman';
  manner: 'Letupan' | 'Letusan' | 'Geseran' | 'Sisian' | 'Getaran' | 'Sengauan' | 'Separuh vokal';
  voiced: boolean;
  nasal: boolean;
  isBorrowed: boolean;
  examples: string[];
  note: BilingualText;
}

export interface DiphthongData {
  symbol: string;
  name: BilingualText;
  startPos: { x: number; y: number };
  endPos: { x: number; y: number };
  examples: string[];
  explanation: BilingualText;
  formantStart: [number, number];
  formantEnd: [number, number];
}
