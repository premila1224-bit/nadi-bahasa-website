import type {
  AudioTrack,
  Flashcard,
  HistoricalLocation,
  QuizQuestion,
  VideoEpisode,
} from '../types';

export const IMAGES = {
  hero: '/src/assets/images/hero_malay_heritage_sky_1798064967430.jpg',
  kuno: '/src/assets/images/bab1_kuno_kingdom_1798064968025.jpg',
  klasik: '/src/assets/images/bab1_klasik_melaka_1798064966645.jpg',
  moden: '/src/assets/images/bab1_moden_malaysia_1798064968302.jpg',
  manuscript: '/src/assets/images/bab3_manuscript_desk_1798064969301.jpg',
  cikguSara: '/src/assets/images/cikgu_sara_portrait_1798064968857.jpg',
};

export interface Bab1Era {
  id: 'asal' | 'kuno' | 'klasik' | 'moden' | 'asing';
  year: string;
  title: { ms: string; en: string };
  subtitle: { ms: string; en: string };
  image: string;
  narration: { ms: string; en: string };
  highlights: { ms: string[]; en: string[] };
  artifacts: { name: string; detail: { ms: string; en: string } }[];
  characterMood: { ms: string; en: string };
  paletteBg: string;
}

export const BAB1_ERAS: Bab1Era[] = [
  {
    id: 'asal',
    year: '2500 SM – 1500 SM',
    title: { ms: 'Asal Usul Bahasa Melayu', en: 'Origins of Bahasa Melayu' },
    subtitle: {
      ms: 'Filum Austronesia & Rumpun Melayu-Polinesia',
      en: 'Austronesian Phylum & Malayo-Polynesian Family',
    },
    image: IMAGES.hero,
    narration: {
      ms: 'Selamat datang ke perjalanan awal Bahasa Melayu! Bahasa kita berasal daripada filum Austronesia yang merangkumi kawasan luas dari Taiwan hingga ke Nusantara dan Lautan Pasifik. Mengikut teori penghijrahan, penutur Melayu Proto dan Melayu Deutro membawa bahasa serta budaya maritim ke Kepulauan Melayu.',
      en: 'Welcome to the earliest chapter of Bahasa Melayu! Our language originates from the Austronesian phylum stretching from Taiwan across the Malay Archipelago and the Pacific. Migrations of Proto-Malay and Deutero-Malay speakers carried maritime traditions and early Malay speech across these waters.',
    },
    highlights: {
      ms: [
        'Pengelasan bahasa berdasarkan usia: Filum (>5,000 tahun), Rumpun (2,500–5,000 tahun), Keluarga (<2,500 tahun).',
        'Dua teori asal usul: Teori Penghijrahan (Yunan & Nusantara) oleh sarjana seperti Hendrik Kern dan R. von Heine Geldern.',
        'Golongan Melayu Proto (2,500 SM) menetap di kawasan pedalaman; Melayu Deutro (1,500 SM) menetap di pesisir pantai.',
      ],
      en: [
        'Language classification by age: Phylum (>5,000 yrs), Stock/Rumpun (2,500–5,000 yrs), Family (<2,500 yrs).',
        'Origin hypotheses include migration from Yunan and indigenous Nusantara development noted by scholars like Hendrik Kern and Heine Geldern.',
        'Proto-Malays (2,500 BCE) settled inland areas, while Deutero-Malays (1,500 BCE) thrived along coastal trading routes.',
      ],
    },
    artifacts: [
      {
        name: 'Salasilah Austronesia',
        detail: {
          ms: 'Menghubungkan bahasa Melayu dengan bahasa Jawa, Sunda, Tagalog, dan Bali.',
          en: 'Connects Malay with Javanese, Sundanese, Tagalog, and Balinese.',
        },
      },
      {
        name: 'Perahu Maritim Awal',
        detail: {
          ms: 'Bukti penguasaan ilmu pelayaran nenek moyang Melayu Deutro.',
          en: 'Evidence of early seafaring mastery among Deutero-Malay ancestors.',
        },
      },
    ],
    characterMood: {
      ms: 'Pelayar Melayu Deutro & penduduk pesisir',
      en: 'Early Deutero-Malay seafarers and coastal villagers',
    },
    paletteBg: 'from-[#0B1D3A] via-[#123261] to-[#275A8C]',
  },
  {
    id: 'kuno',
    year: 'Abad ke-7 – ke-13 M',
    title: { ms: 'Bahasa Melayu Kuno', en: 'Old Malay (Bahasa Melayu Kuno)' },
    subtitle: {
      ms: 'Era Empayar Srivijaya & Pengaruh Sanskrit',
      en: 'Srivijaya Empire & Sanskrit Influence',
    },
    image: IMAGES.kuno,
    narration: {
      ms: 'Lihatlah keagungan pelabuhan Srivijaya! Pada abad ketujuh hingga ketiga belas Masihi, Bahasa Melayu Kuno menjadi lingua franca perdagangan dan pentadbiran. Bukti utamanya terukir pada Batu Bersurat Kedukan Bukit, Talang Tuwo, Kota Kapur, dan Karang Brahi menggunakan tulisan Pallava dan Kawi.',
      en: 'Behold the maritime glory of Srivijaya! From the 7th to 13th century CE, Old Malay served as the lingua franca of trade and administration. Its enduring records survive on inscriptions like Kedukan Bukit, Talang Tuwo, Kota Kapur, and Karang Brahi carved in Pallava and Kawi scripts.',
    },
    highlights: {
      ms: [
        'Tulisan utama: Pallava (India Selatan), Nagari, dan Kawi.',
        'Pengaruh bahasa Sanskrit ketara dalam kata abstrak, pentadbiran, dan agama Hindu-Buddha (cth: dharmma, sukhacitta, nagara).',
        'Ciri morfologi khas: awalan mar- (ber-), ni- (di-), dan tiada bunyi e pepet yang sering diganti dengan vokal a.',
      ],
      en: [
        'Primary scripts: Pallava (South Indian), Nagari, and Kawi.',
        'Strong Sanskrit influence in governance, philosophy, and religion (e.g., dharmma, sukhacitta, nagara).',
        'Distinct morphology: prefixes mar- (modern ber-), ni- (modern di-), and frequent vowel a where modern schwa appears.',
      ],
    },
    artifacts: [
      {
        name: 'Batu Bersurat Kedukan Bukit (683 M)',
        detail: {
          ms: 'Ditemui di Palembang; mencatatkan ekspedisi Dapunta Hyang.',
          en: 'Found in Palembang; records Dapunta Hyang’s expedition.',
        },
      },
      {
        name: 'Batu Bersurat Talang Tuwo (684 M)',
        detail: {
          ms: 'Mencatatkan pembinaan Taman Sriksetra untuk kesejahteraan rakyat.',
          en: 'Commemorates the founding of Sriksetra Garden for the public good.',
        },
      },
      {
        name: 'Batu Bersurat Kota Kapur (686 M)',
        detail: {
          ms: 'Ditemui di Pulau Bangka; mengandungi sumpah taat setia kepada Srivijaya.',
          en: 'Found on Bangka Island; records an oath of allegiance to Srivijaya.',
        },
      },
      {
        name: 'Batu Bersurat Karang Brahi (686 M)',
        detail: {
          ms: 'Ditemui di hulu Sungai Merangin, Jambi.',
          en: 'Discovered upstream along the Merangin River in Jambi.',
        },
      },
    ],
    characterMood: {
      ms: 'Utusan Srivijaya & pengukir batu bersurat',
      en: 'Srivijaya envoys and stone engravers',
    },
    paletteBg: 'from-[#0D2342] via-[#1B4270] to-[#3B739E]',
  },
  {
    id: 'klasik',
    year: 'Abad ke-14 – ke-19 M',
    title: { ms: 'Bahasa Melayu Klasik', en: 'Classical Malay (Bahasa Melayu Klasik)' },
    subtitle: {
      ms: 'Zaman Kegemilangan Melaka, Islam & Tulisan Jawi',
      en: 'Melaka Sultanate, Islam & Jawi Script',
    },
    image: IMAGES.klasik,
    narration: {
      ms: 'Kita kini tiba di zaman kegemilangan Kesultanan Melayu Melaka! Kedatangan Islam memperkenalkan tulisan Jawi dan memperkaya kosa kata Arab serta Parsi. Karya agung seperti Sulalatus Salatin dan Hikayat Hang Tuah lahir pada zaman ini, menggunakan ayat panjang, berbelit, serta kata pangkal ayat seperti maka, hatta, dan alkisah.',
      en: 'We have arrived at the golden age of the Melaka Sultanate! The arrival of Islam introduced Jawi script and enriched Malay with Arabic and Persian vocabulary. Masterpieces such as Sulalatus Salatin and Hikayat Hang Tuah flourished with ornate prose and discourse openers like maka, hatta, and alkisah.',
    },
    highlights: {
      ms: [
        'Batu Bersurat Terengganu (1303 M / 702 H) menjadi bukti terawal penggunaan tulisan Jawi di Tanah Melayu.',
        'Ciri bahasa: ayat panjang dan berulang, banyak menggunakan ayat pasif, dan kata pangkal ayat (maka, sebermula, hatta, alkisah).',
        'Bahasa Melayu menjadi bahasa ilmu, diplomasi, undang-undang (Hukum Kanun Melaka), dan perdagangan antarabangsa.',
      ],
      en: [
        'The Terengganu Inscription Stone (1303 CE / 702 AH) is the earliest known Jawi record in the Malay Peninsula.',
        'Stylistic features: long periodic sentences, frequent passive voice, and classical openers (maka, sebermula, hatta, alkisah).',
        'Served as the language of scholarship, diplomacy, maritime law (Hukum Kanun Melaka), and international trade.',
      ],
    },
    artifacts: [
      {
        name: 'Batu Bersurat Terengganu (1303 M)',
        detail: {
          ms: 'Bukti peralihan sistem tulisan daripada Pallava kepada Jawi.',
          en: 'Evidence of the transition from Pallava script to Jawi.',
        },
      },
      {
        name: 'Sulalatus Salatin (Sejarah Melayu)',
        detail: {
          ms: 'Karya historiografi Melayu klasik yang merakam kegemilangan Melaka.',
          en: 'Classical Malay chronicle recording Melaka’s royal heritage.',
        },
      },
    ],
    characterMood: {
      ms: 'Bendahara, pujangga istana & pedagang Melaka',
      en: 'Royal scribes, court scholars, and Melaka merchants',
    },
    paletteBg: 'from-[#0E2448] via-[#1C4A82] to-[#4E8BC0]',
  },
  {
    id: 'moden',
    year: 'Abad ke-19 – Kini',
    title: { ms: 'Bahasa Melayu Moden', en: 'Modern Malay (Bahasa Melayu Moden)' },
    subtitle: {
      ms: 'Perancangan Bahasa, DBP & Peranan Global',
      en: 'Language Planning, DBP & Global Role',
    },
    image: IMAGES.moden,
    narration: {
      ms: 'Kini kita melangkah ke era Bahasa Melayu Moden! Bermula dengan sumbangan tokoh seperti Abdullah bin Abdul Kadir Munsyi dan Raja Ali Haji, bahasa kita dimantapkan melalui penubuhan Dewan Bahasa dan Pustaka pada 22 Jun 1956, Perkara 152 Perlembagaan Persekutuan, serta Akta Bahasa Kebangsaan 1963/67.',
      en: 'Now we step into the Modern Malay era! Beginning with pioneers like Abdullah Munsyi and Raja Ali Haji, our language was standardized through Dewan Bahasa dan Pustaka (founded 22 June 1956), Article 152 of the Federal Constitution, and the National Language Act 1963/67.',
    },
    highlights: {
      ms: [
        'Tokoh zaman peralihan & moden: Abdullah Munsyi (Bapa Kesusasteraan Melayu Moden), Raja Ali Haji, Za’ba.',
        'Perancangan bahasa terbahagi kepada Perancangan Korpus (ejaan, istilah, tatabahasa) dan Perancangan Taraf (dasar & perundangan).',
        'Pertubuhan penting: Pakatan Belajar-Mengajar Pengetahuan Bahasa (P.Bm.P.B.), ASAS 50, dan Dewan Bahasa dan Pustaka (DBP).',
      ],
      en: [
        'Key pioneers: Abdullah Munsyi, Raja Ali Haji, and Pendeta Za’ba.',
        'Language planning encompasses Corpus Planning (spelling, terminology, grammar) and Status Planning (policy & law).',
        'Major institutions: P.Bm.P.B., ASAS 50, and Dewan Bahasa dan Pustaka (DBP).',
      ],
    },
    artifacts: [
      {
        name: 'Perkara 152 Perlembagaan',
        detail: {
          ms: 'Memperuntukkan bahasa Melayu sebagai bahasa kebangsaan Malaysia.',
          en: 'Establishes Malay as the national language of Malaysia.',
        },
      },
      {
        name: 'Sistem Ejaan Baharu (1972)',
        detail: {
          ms: 'Penyeragaman ejaan Malaysia–Indonesia bagi mempermudah ilmu serantau.',
          en: 'Harmonized Malaysia–Indonesia spelling for regional scholarship.',
        },
      },
    ],
    characterMood: {
      ms: 'Mahasiswa, guru bahasa & penulis kontemporari',
      en: 'University students, linguists, and contemporary authors',
    },
    paletteBg: 'from-[#0B1F3F] via-[#1E5494] to-[#6FB3E0]',
  },
  {
    id: 'asing',
    year: 'Rentas Zaman',
    title: { ms: 'Unsur Asing dalam Bahasa Melayu', en: 'Foreign Influences in Bahasa Melayu' },
    subtitle: {
      ms: 'Penyerapan Sanskrit, Arab, Portugis, Belanda, Inggeris, Cina & Tamil',
      en: 'Loanwords from Sanskrit, Arabic, Portuguese, Dutch, English, Chinese & Tamil',
    },
    image: IMAGES.manuscript,
    narration: {
      ms: 'Bahasa Melayu bersifat terbuka dan dinamik! Melalui perdagangan, agama, dan pendidikan, bahasa kita menerima kata pinjaman daripada bahasa Sanskrit, Arab, Portugis, Belanda, Inggeris, Cina, dan Tamil tanpa kehilangan jati diri asalnya.',
      en: 'Bahasa Melayu is open and dynamic! Through trade, faith, and scholarship, our language absorbed loanwords from Sanskrit, Arabic, Portuguese, Dutch, English, Chinese, and Tamil while preserving its authentic identity.',
    },
    highlights: {
      ms: [
        'Sanskrit: agama, syurga, menteri, bahasa, guru, sastera, cinta.',
        'Arab: ilmu, hakim, masjid, akhlak, syukur, kitab, musafir.',
        'Portugis & Belanda: meja, kemeja, jendela, bendera, sepatu (Portugis); buku, duit, rokok, laci (Belanda).',
        'Inggeris: teknologi, universiti, sistem, psikologi, komputer.',
        'Cina & Tamil: tauhu, beca, mi, tanglung (Cina); kedai, kapal, kolam, putu (Tamil).',
      ],
      en: [
        'Sanskrit: agama (religion), syurga (heaven), menteri (minister), bahasa (language), sastera (literature).',
        'Arabic: ilmu (knowledge), hakim (judge), masjid (mosque), akhlak (ethics), syukur (gratitude).',
        'Portuguese & Dutch: meja, kemeja, jendela, bendera (Portuguese); buku, duit, rokok, laci (Dutch).',
        'English: teknologi, universiti, sistem, psikologi, komputer.',
        'Chinese & Tamil: tauhu, beca, mi, tanglung (Chinese); kedai, kapal, kolam, putu (Tamil).',
      ],
    },
    artifacts: [
      {
        name: 'Peminjaman Terus & Terjemahan',
        detail: {
          ms: 'Contoh pinjam terus: radio, atom. Pinjam terjemahan: pasar raya (supermarket).',
          en: 'Direct loan: radio, atom. Calque/translation: pasar raya (supermarket).',
        },
      },
    ],
    characterMood: {
      ms: 'Cendekiawan & pedagang pelbagai bangsa',
      en: 'Multicultural scholars and merchants',
    },
    paletteBg: 'from-[#0D213D] via-[#1B4978] to-[#5694C2]',
  },
];

export const HISTORICAL_LOCATIONS: HistoricalLocation[] = [
  {
    id: 'palembang',
    name: 'Palembang (Kedukan Bukit & Talang Tuwo)',
    era: { ms: 'Bahasa Melayu Kuno', en: 'Old Malay' },
    year: '683–684 M',
    x: 42,
    y: 66,
    category: 'kuno',
    artifact: {
      ms: 'Batu Bersurat Kedukan Bukit (683 M) & Talang Tuwo (684 M)',
      en: 'Kedukan Bukit (683 CE) & Talang Tuwo (684 CE) Inscriptions',
    },
    summary: {
      ms: 'Pusat pemerintahan awal Empayar Srivijaya di Sumatera Selatan. Batu bersurat di sini membuktikan bahasa Melayu Kuno digunakan secara rasmi dalam pentadbiran.',
      en: 'Early heartland of the Srivijaya Empire in South Sumatra. Inscriptions here prove Old Malay was used as an official administrative language.',
    },
  },
  {
    id: 'bangka',
    name: 'Pulau Bangka (Kota Kapur)',
    era: { ms: 'Bahasa Melayu Kuno', en: 'Old Malay' },
    year: '686 M',
    x: 47,
    y: 61,
    category: 'kuno',
    artifact: {
      ms: 'Batu Bersurat Kota Kapur (686 M)',
      en: 'Kota Kapur Inscription (686 CE)',
    },
    summary: {
      ms: 'Menjadi saksi perluasan kuasa Srivijaya ke arah Jawa serta mengandungi sumpah setia dan peringatan keras kepada penderhaka.',
      en: 'Marks Srivijaya’s maritime reach toward Java and records an oath of loyalty with solemn warnings against rebellion.',
    },
  },
  {
    id: 'jambi',
    name: 'Jambi (Karang Brahi)',
    era: { ms: 'Bahasa Melayu Kuno', en: 'Old Malay' },
    year: '686 M',
    x: 37,
    y: 56,
    category: 'kuno',
    artifact: {
      ms: 'Batu Bersurat Karang Brahi (686 M)',
      en: 'Karang Brahi Inscription (686 CE)',
    },
    summary: {
      ms: 'Ditemui di tepi Sungai Merangin, Jambi; mengandungi isi sumpah yang serupa dengan Batu Bersurat Kota Kapur.',
      en: 'Discovered beside the Merangin River in Jambi with a royal oath paralleling the Kota Kapur inscription.',
    },
  },
  {
    id: 'terengganu',
    name: 'Kuala Berang, Terengganu',
    era: { ms: 'Bahasa Melayu Klasik', en: 'Classical Malay' },
    year: '1303 M (702 H)',
    x: 42,
    y: 34,
    category: 'klasik',
    artifact: {
      ms: 'Batu Bersurat Terengganu',
      en: 'Terengganu Inscription Stone',
    },
    summary: {
      ms: 'Bukti bertulis terawal tentang kedatangan Islam dan penggunaan tulisan Jawi di Semenanjung Tanah Melayu.',
      en: 'Earliest written evidence of Islam and Jawi script on the Malay Peninsula.',
    },
  },
  {
    id: 'melaka',
    name: 'Kesultanan Melayu Melaka',
    era: { ms: 'Bahasa Melayu Klasik', en: 'Classical Malay' },
    year: '1400–1511 M',
    x: 36,
    y: 45,
    category: 'klasik',
    artifact: {
      ms: 'Hukum Kanun Melaka & Sulalatus Salatin',
      en: 'Melaka Maritime Code & Sulalatus Salatin',
    },
    summary: {
      ms: 'Pelabuhan entrepot antarabangsa yang memartabatkan bahasa Melayu sebagai lingua franca Nusantara serta bahasa diplomasi dan ilmu.',
      en: 'International entrepot port that elevated Malay as the archipelago’s lingua franca of trade, diplomacy, and scholarship.',
    },
  },
  {
    id: 'johor',
    name: 'Johor–Riau (Pulau Penyengat)',
    era: { ms: 'Peralihan ke Moden', en: 'Classical to Modern' },
    year: 'Abad ke-17 – ke-19 M',
    x: 44,
    y: 50,
    category: 'moden',
    artifact: {
      ms: 'Bustanul Katibin & Tuhfat al-Nafis',
      en: 'Bustanul Katibin & Tuhfat al-Nafis',
    },
    summary: {
      ms: 'Pusat kebudayaan dan persuratan Melayu yang melahirkan Raja Ali Haji serta menjadi asas bahasa Melayu baku moden.',
      en: 'Literary center producing Raja Ali Haji’s linguistic works that shaped standard Modern Malay.',
    },
  },
  {
    id: 'kl',
    name: 'Kuala Lumpur (DBP)',
    era: { ms: 'Bahasa Melayu Moden', en: 'Modern Malay' },
    year: '22 Jun 1956',
    x: 33,
    y: 39,
    category: 'moden',
    artifact: {
      ms: 'Ibu Pejabat Dewan Bahasa dan Pustaka',
      en: 'Dewan Bahasa dan Pustaka Headquarters',
    },
    summary: {
      ms: 'Teras perancangan korpus dan taraf Bahasa Melayu Moden sebagai bahasa kebangsaan, bahasa rasmi, dan bahasa ilmu di Malaysia.',
      en: 'Hub of corpus and status planning advancing Malay as Malaysia’s national, official, and academic language.',
    },
  },
  {
    id: 'brunei',
    name: 'Brunei Darussalam',
    era: { ms: 'Rantau Nusantara', en: 'Nusantara Region' },
    year: 'Abad ke-15 – Kini',
    x: 72,
    y: 31,
    category: 'klasik',
    artifact: {
      ms: 'Syair Awang Semaun & MABBIM',
      en: 'Syair Awang Semaun & MABBIM Council',
    },
    summary: {
      ms: 'Ahli pengasas bersama MABBIM yang bekerjasama menyelaraskan istilah dan ejaan bahasa Melayu serantau.',
      en: 'Partner nation in MABBIM harmonizing Malay terminology and orthography across the region.',
    },
  },
];

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    chapter: 1,
    term: { ms: 'Filum Austronesia', en: 'Austronesian Phylum' },
    definition: {
      ms: 'Kelompok bahasa induk yang berusia lebih daripada 5,000 tahun dan merangkumi bahasa Melayu serta ratusan bahasa serantau.',
      en: 'A parent language phylum older than 5,000 years encompassing Malay and hundreds of regional languages.',
    },
    example: { ms: 'Bahasa Melayu, Jawa, Tagalog, Malagasi.', en: 'Malay, Javanese, Tagalog, Malagasy.' },
  },
  {
    id: 'fc-2',
    chapter: 1,
    term: { ms: 'Tulisan Pallava', en: 'Pallava Script' },
    definition: {
      ms: 'Sistem tulisan purba berasal dari India Selatan yang digunakan pada batu bersurat Bahasa Melayu Kuno abad ke-7 Masihi.',
      en: 'Ancient South Indian script used on 7th-century Old Malay stone inscriptions.',
    },
    example: {
      ms: 'Batu Bersurat Kedukan Bukit (683 M).',
      en: 'Kedukan Bukit Inscription (683 CE).',
    },
  },
  {
    id: 'fc-3',
    chapter: 1,
    term: { ms: 'Lingua Franca', en: 'Lingua Franca' },
    definition: {
      ms: 'Bahasa perantaraan yang digunakan oleh masyarakat pelbagai bangsa untuk perdagangan, pentadbiran, dan komunikasi.',
      en: 'A bridge language used among speakers of diverse backgrounds for trade, governance, and communication.',
    },
    example: {
      ms: 'Bahasa Melayu di pelabuhan Melaka abad ke-15.',
      en: 'Malay at the 15th-century port of Melaka.',
    },
  },
  {
    id: 'fc-4',
    chapter: 2,
    term: { ms: 'Fonem', en: 'Phoneme' },
    definition: {
      ms: 'Unit bunyi terkecil yang berfungsi membezakan makna perkataan dalam sesuatu bahasa.',
      en: 'The smallest sound unit capable of distinguishing word meaning in a language.',
    },
    example: { ms: '/tukul/ vs /pukul/ — fonem /t/ dan /p/.', en: '/tukul/ vs /pukul/ — phonemes /t/ and /p/.' },
  },
  {
    id: 'fc-5',
    chapter: 2,
    term: { ms: 'Alofon', en: 'Allophone' },
    definition: {
      ms: 'Kelainan bunyi bagi sesuatu fonem yang hadir dalam konteks tertentu tanpa mengubah makna perkataan.',
      en: 'A contextual variant pronunciation of the same phoneme that does not alter word meaning.',
    },
    example: {
      ms: '/tengok/ disebut sebagai [tengoʔ] (hentian glotis).',
      en: '/tengok/ realized as [tengoʔ] (glottal stop).',
    },
  },
  {
    id: 'fc-6',
    chapter: 2,
    term: { ms: 'Diftong vs Rangkap Vokal', en: 'Diphthong vs Vowel Cluster' },
    definition: {
      ms: 'Diftong merupakan geluncuran dua vokal dalam satu suku kata; rangkap vokal ialah dua vokal bersebelahan dalam dua suku kata berasingan.',
      en: 'A diphthong glides within one syllable; a vowel cluster spans two adjacent separate syllables.',
    },
    example: {
      ms: 'Diftong: pu-lau (/au/). Rangkap vokal: ka-ut (/a.u/).',
      en: 'Diphthong: pu-lau (/au/). Vowel cluster: ka-ut (/a.u/).',
    },
  },
  {
    id: 'fc-7',
    chapter: 3,
    term: { ms: 'Teknik SQ3R', en: 'SQ3R Reading Method' },
    definition: {
      ms: 'Strategi membaca kritis merangkumi Survey (Tinjau), Question (Soal), Read (Baca), Recite (Sebut), dan Review (Semak).',
      en: 'Critical reading method: Survey, Question, Read, Recite, and Review.',
    },
    example: {
      ms: 'Membantu pelajar memahami teks akademik STPM secara mendalam.',
      en: 'Helps students analyze dense STPM academic texts thoroughly.',
    },
  },
  {
    id: 'fc-8',
    chapter: 4,
    term: { ms: 'Kohesi & Koheren', en: 'Cohesion & Coherence' },
    definition: {
      ms: 'Kohesi ialah pertautan bentuk bahasa (penanda wacana, rujukan); koheren ialah kesepaduan idea dan makna antara perenggan.',
      en: 'Cohesion links surface language (markers, references); coherence unifies underlying ideas and logic.',
    },
    example: {
      ms: 'Oleh itu, sehubungan dengan itu, tuntasnya.',
      en: 'Oleh itu (therefore), sehubungan dengan itu (accordingly), tuntasnya (in conclusion).',
    },
  },
];

export const VIDEO_EPISODES: VideoEpisode[] = [
  {
    id: 'vid-1',
    chapter: 1,
    title: {
      ms: 'Episod 1: Jejak Srivijaya & Batu Bersurat Kuno',
      en: 'Episode 1: Traces of Srivijaya & Ancient Inscriptions',
    },
    duration: '04:30',
    image: IMAGES.kuno,
    synopsis: {
      ms: 'Ikuti penceritaan Cikgu Sara menyusuri sungai Palembang dan penemuan batu bersurat abad ke-7 yang membuktikan kematangan Bahasa Melayu Kuno.',
      en: 'Follow Cikgu Sara along Palembang’s rivers exploring 7th-century stone inscriptions proving Old Malay’s early sophistication.',
    },
    keyPoints: [
      { ms: 'Bukti bertulis terawal bertarikh 683 Masihi.', en: 'Earliest dated record from 683 CE.' },
      { ms: 'Penggunaan aksara Pallava dan kata pinjaman Sanskrit.', en: 'Pallava script and Sanskrit loanwords.' },
      { ms: 'Peranan pelabuhan maritim sebagai pusat ilmu.', en: 'Role of maritime ports as learning hubs.' },
    ],
    narration: {
      ms: 'Pada abad ketujuh Masihi, kapal-kapal dagang belayar merentasi Selat Melaka membawa rempah, ilmu, dan bahasa Melayu Kuno. Di atas batu sungai yang kukuh, jurutulis mengukir titah raja dengan huruf Pallava.',
      en: 'In the 7th century CE, trading ships sailed across the Strait of Melaka carrying spices, knowledge, and Old Malay. Royal scribes carved enduring decrees onto river stones in Pallava script.',
    },
  },
  {
    id: 'vid-2',
    chapter: 1,
    title: {
      ms: 'Episod 2: Kegemilangan Melaka & Kelahiran Jawi',
      en: 'Episode 2: Melaka’s Golden Age & Rise of Jawi',
    },
    duration: '05:10',
    image: IMAGES.klasik,
    synopsis: {
      ms: 'Menyelami transformasi Bahasa Melayu Klasik sebagai bahasa diplomasi, sastera istana, dan undang-undang antarabangsa.',
      en: 'Exploring Classical Malay’s transformation into the language of diplomacy, court literature, and maritime law.',
    },
    keyPoints: [
      { ms: 'Batu Bersurat Terengganu (1303 M).', en: 'Terengganu Inscription Stone (1303 CE).' },
      { ms: 'Ciri ayat panjang dan kata pangkal ayat klasik.', en: 'Periodic sentences and classical openers.' },
      { ms: 'Karya agung Sulalatus Salatin.', en: 'Masterpiece Sulalatus Salatin.' },
    ],
    narration: {
      ms: 'Di istana Melaka yang megah, para pujangga duduk bersila menulis manuskrip di atas kertas halus menggunakan dakwat hitam. Huruf Jawi menyatukan dunia Melayu dengan tamadun Islam.',
      en: 'In the grand court of Melaka, scholars sat writing manuscripts with reed pens and dark ink. Jawi script bridged the Malay world with Islamic scholarship.',
    },
  },
  {
    id: 'vid-3',
    chapter: 2,
    title: {
      ms: 'Episod 3: Misteri Penghasilan Bunyi Bahasa',
      en: 'Episode 3: Mystery of Speech Sound Production',
    },
    duration: '06:00',
    image: IMAGES.hero,
    synopsis: {
      ms: 'Bagaimana aliran udara daripada paru-paru diolah oleh lidah, bibir, dan pita suara untuk menghasilkan 6 vokal, 3 diftong, dan puluhan konsonan.',
      en: 'How airflow from the lungs is shaped by the tongue, lips, and vocal folds to produce 6 vowels, 3 diphthongs, and consonants.',
    },
    keyPoints: [
      { ms: 'Beza artikulator aktif dan daerah artikulasi.', en: 'Active articulators vs passive places.' },
      { ms: 'Getaran pita suara membezakan bunyi bersuara.', en: 'Vocal fold vibration distinguishes voicing.' },
      { ms: 'Peranan rongga hidung dalam bunyi sengauan.', en: 'Nasal cavity resonance for nasal sounds.' },
    ],
    narration: {
      ms: 'Setiap kali kita menuturkan perkataan seperti “warisan” atau “bahasa”, udara bergerak keluar melalui peti suara. Apabila lelangit lembut diturunkan, udara turut keluar melalui rongga hidung.',
      en: 'Every time we speak a word like warisan or bahasa, air rises past the vocal folds. When the soft palate lowers, air resonates through the nasal cavity.',
    },
  },
  {
    id: 'vid-4',
    chapter: 3,
    title: {
      ms: 'Episod 4: Membaca Kritis & Analisis Wacana',
      en: 'Episode 4: Critical Reading & Discourse Analysis',
    },
    duration: '04:45',
    image: IMAGES.manuscript,
    synopsis: {
      ms: 'Panduan mengesan isi tersurat dan tersirat, membezakan fakta daripada pendapat, serta menilai kewibawaan hujah.',
      en: 'Guide to spotting explicit and implicit ideas, separating fact from opinion, and evaluating arguments.',
    },
    keyPoints: [
      { ms: 'Skimming untuk gambaran umum, scanning untuk fakta khusus.', en: 'Skimming for gist, scanning for specifics.' },
      { ms: 'Pola deduktif vs induktif dalam perenggan.', en: 'Deductive vs inductive paragraph logic.' },
      { ms: 'Penanda wacana penegasan dan kesimpulan.', en: 'Discourse markers for emphasis and closure.' },
    ],
    narration: {
      ms: 'Membaca secara kritis bukan sekadar mengeja huruf, tetapi menilai maksud, hujah, dan nilai murni di sebalik setiap baris manuskrip dan rencana.',
      en: 'Critical reading goes beyond decoding words; it examines intent, evidence, and perspective behind every manuscript and essay.',
    },
  },
];

export const AUDIO_TRACKS: AudioTrack[] = [
  {
    id: 'aud-1',
    chapter: 1,
    title: { ms: 'Narasi: Mukadimah Nadi Bahasa', en: 'Narration: Introduction to Nadi Bahasa' },
    subtitle: { ms: 'Suara Cikgu Sara · Pengenalan Warisan', en: 'Cikgu Sara · Heritage Opening' },
    duration: '0:42',
    type: 'narration',
    script: {
      ms: 'Assalamualaikum dan salam sejahtera! Saya Cikgu Sara. Selamat datang ke Nadi Bahasa: menelusuri akar, menyemai warisan, menghidupkan bahasa. Mari kita kembara merentasi zaman bersama-sama!',
      en: 'Greetings and welcome! I am Cikgu Sara. Welcome to Nadi Bahasa: tracing our roots, nurturing heritage, keeping language alive. Let us journey through time together!',
    },
  },
  {
    id: 'aud-2',
    chapter: 1,
    title: { ms: 'Sejarah Bahasa Melayu Kuno ke Moden', en: 'Journey: Old Malay to Modern Malay' },
    subtitle: { ms: 'Bab 1 · Ringkasan Dokumentari', en: 'Chapter 1 · Documentary Summary' },
    duration: '0:55',
    type: 'narration',
    script: {
      ms: 'Bahasa Melayu berkembang daripada rumpun Austronesia, merakam sejarah pada batu bersurat Srivijaya, mekar dengan tulisan Jawi di istana Melaka, dan kini dimartabatkan sebagai bahasa ilmu moden melalui Dewan Bahasa dan Pustaka.',
      en: 'Bahasa Melayu evolved from the Austronesian stock, carved on Srivijaya inscriptions, blossomed with Jawi in Melaka, and stands today as a modern academic language championed by Dewan Bahasa dan Pustaka.',
    },
  },
  {
    id: 'aud-3',
    chapter: 2,
    title: { ms: 'Demonstrasi 6 Bunyi Vokal Bahasa Melayu', en: 'Demo: 6 Malay Vowel Sounds' },
    subtitle: { ms: 'Bab 2 · /i/, /e/, /a/, /ə/, /u/, /o/', en: 'Chapter 2 · /i/, /e/, /a/, /ə/, /u/, /o/' },
    duration: '0:35',
    type: 'pronunciation',
    phonetic: '/i/ · /e/ · /a/ · /ə/ · /u/ · /o/',
    script: {
      ms: 'Dengar dan sebut dengan jelas: i seperti ikat dan tikus. e taling seperti enak dan telor. a seperti angkat dan balang. e pepet seperti empuk dan embun. u seperti umbut dan tusuk. o seperti obor-obor dan potong.',
      en: 'Listen and repeat carefully: i as in ikat. e as in enak. a as in angkat. schwa ə as in empuk and embun. u as in umbut. o as in obor-obor and potong.',
    },
  },
  {
    id: 'aud-4',
    chapter: 2,
    title: { ms: 'Demonstrasi 3 Diftong & Rangkap Vokal', en: 'Demo: 3 Diphthongs & Vowel Clusters' },
    subtitle: { ms: 'Bab 2 · /ai/, /au/, /oi/ vs /a.u/', en: 'Chapter 2 · /ai/, /au/, /oi/ vs /a.u/' },
    duration: '0:30',
    type: 'pronunciation',
    phonetic: '/ai/ · /au/ · /oi/',
    script: {
      ms: 'Diftong ai dalam rambai dan petai. Diftong au dalam pulau dan lemau. Diftong oi dalam amboi dan sepoi. Bandingkan pulau yang mempunyai satu geluncuran dengan kaut yang terdiri daripada dua suku kata.',
      en: 'Diphthong ai in rambai and petai. Diphthong au in pulau and lemau. Diphthong oi in amboi and sepoi. Compare pulau (one glide) with ka-ut (two syllables).',
    },
  },
  {
    id: 'aud-5',
    chapter: 'ambience',
    title: { ms: 'Suasana Kampung Melayu & Sungai Tenang', en: 'Malay Village & Gentle River Ambience' },
    subtitle: { ms: 'Muzik Pentatonik · Burung · Bayu', en: 'Pentatonic Chimes · Birds · Breeze' },
    duration: '∞',
    type: 'ambience',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // BAB 1 (5 questions)
  {
    id: 'q1-1',
    chapter: 1,
    question: {
      ms: 'Batu bersurat manakah yang bertarikh 683 Masihi dan menjadi bukti awal Bahasa Melayu Kuno?',
      en: 'Which stone inscription dated 683 CE is an early record of Old Malay?',
    },
    options: [
      { ms: 'Batu Bersurat Terengganu', en: 'Terengganu Inscription Stone' },
      { ms: 'Batu Bersurat Kedukan Bukit', en: 'Kedukan Bukit Inscription' },
      { ms: 'Batu Bersurat Kota Kapur', en: 'Kota Kapur Inscription' },
      { ms: 'Batu Bersurat Karang Brahi', en: 'Karang Brahi Inscription' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Batu Bersurat Kedukan Bukit bertarikh 683 M ditemui di Palembang dan mencatatkan ekspedisi Dapunta Hyang.',
      en: 'The Kedukan Bukit inscription (683 CE) was discovered in Palembang and records Dapunta Hyang’s expedition.',
    },
  },
  {
    id: 'q1-2',
    chapter: 1,
    question: {
      ms: 'Apakah sistem tulisan utama yang digunakan pada batu bersurat abad ke-7 di Srivijaya?',
      en: 'Which primary script appeared on 7th-century Srivijaya inscriptions?',
    },
    options: [
      { ms: 'Tulisan Jawi', en: 'Jawi script' },
      { ms: 'Tulisan Rumi', en: 'Rumi (Latin) script' },
      { ms: 'Tulisan Pallava', en: 'Pallava script' },
      { ms: 'Tulisan Rencong sahaja', en: 'Rencong script only' },
    ],
    correctIndex: 2,
    explanation: {
      ms: 'Tulisan Pallava berasal dari India Selatan dan digunakan meluas pada era Bahasa Melayu Kuno.',
      en: 'Pallava script originated in South India and was widely used during the Old Malay era.',
    },
  },
  {
    id: 'q1-3',
    chapter: 1,
    question: {
      ms: 'Bilakah tarikh rasmi yang terukir pada Batu Bersurat Terengganu?',
      en: 'What date is inscribed on the Terengganu Inscription Stone?',
    },
    options: [
      { ms: '684 Masihi', en: '684 CE' },
      { ms: '1303 Masihi (702 Hijrah)', en: '1303 CE (702 AH)' },
      { ms: '1400 Masihi', en: '1400 CE' },
      { ms: '1511 Masihi', en: '1511 CE' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Batu Bersurat Terengganu bertarikh 1303 M (702 H) dan membuktikan penggunaan awal tulisan Jawi di Tanah Melayu.',
      en: 'Dated 1303 CE (702 AH), the Terengganu Stone confirms early use of Jawi script in the Malay Peninsula.',
    },
  },
  {
    id: 'q1-4',
    chapter: 1,
    question: {
      ms: 'Perkataan pinjaman “meja”, “kemeja”, dan “jendela” berasal daripada bahasa...',
      en: 'The loanwords “meja”, “kemeja”, and “jendela” originate from...',
    },
    options: [
      { ms: 'Belanda', en: 'Dutch' },
      { ms: 'Portugis', en: 'Portuguese' },
      { ms: 'Sanskrit', en: 'Sanskrit' },
      { ms: 'Arab', en: 'Arabic' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Perkataan meja, kemeja, jendela, bendera, dan sepatu dipinjam daripada bahasa Portugis.',
      en: 'Words such as meja, kemeja, jendela, bendera, and sepatu entered Malay from Portuguese.',
    },
  },
  {
    id: 'q1-5',
    chapter: 1,
    question: {
      ms: 'Perkara manakah dalam Perlembagaan Persekutuan yang memperuntukkan kedudukan bahasa Melayu sebagai bahasa kebangsaan?',
      en: 'Which Article of the Federal Constitution establishes Malay as the national language?',
    },
    options: [
      { ms: 'Perkara 151', en: 'Article 151' },
      { ms: 'Perkara 152', en: 'Article 152' },
      { ms: 'Perkara 153', en: 'Article 153' },
      { ms: 'Perkara 160', en: 'Article 160' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Perkara 152 Perlembagaan Persekutuan memartabatkan bahasa Melayu sebagai bahasa kebangsaan Malaysia.',
      en: 'Article 152 enshrines Bahasa Melayu as Malaysia’s national language.',
    },
  },
  // BAB 2 (5 questions)
  {
    id: 'q2-1',
    chapter: 2,
    question: {
      ms: 'Pasangan perkataan /tukul/ dan /pukul/ digunakan untuk membuktikan konsep...',
      en: 'The minimal pair /tukul/ and /pukul/ demonstrates the concept of...',
    },
    options: [
      { ms: 'Alofon', en: 'Allophones' },
      { ms: 'Fonem', en: 'Phonemes' },
      { ms: 'Diftong', en: 'Diphthongs' },
      { ms: 'Rangkap vokal', en: 'Vowel clusters' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Penggantian /t/ dengan /p/ mengubah makna perkataan; justeru kedua-duanya ialah fonem berbeza.',
      en: 'Swapping /t/ and /p/ changes word meaning, proving they are distinct phonemes.',
    },
  },
  {
    id: 'q2-2',
    chapter: 2,
    question: {
      ms: 'Dalam sebutan [tengoʔ] bagi perkataan /tengok/, bunyi [ʔ] ialah contoh...',
      en: 'In [tengoʔ] for /tengok/, the sound [ʔ] is an example of...',
    },
    options: [
      { ms: 'Diftong', en: 'Diphthong' },
      { ms: 'Alofon bagi fonem /k/', en: 'Allophone of phoneme /k/' },
      { ms: 'Vokal hadapan tinggi', en: 'High front vowel' },
      { ms: 'Konsonan getaran', en: 'Trill consonant' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Fonem /k/ direalisasikan sebagai hentian glotis [ʔ] pada akhir suku kata tertutup tanpa mengubah makna.',
      en: 'Phoneme /k/ is realized as a glottal stop [ʔ] in syllable-final position without changing meaning.',
    },
  },
  {
    id: 'q2-3',
    chapter: 2,
    question: {
      ms: 'Antara berikut, perkataan manakah yang mengandungi bunyi diftong /oi/?',
      en: 'Which of the following words contains the diphthong /oi/?',
    },
    options: [
      { ms: 'Kaut', en: 'Kaut' },
      { ms: 'Boikot', en: 'Boikot' },
      { ms: 'Pulau', en: 'Pulau' },
      { ms: 'Giat', en: 'Giat' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Boikot (boi-kot) mengandungi diftong /oi/ dalam satu suku kata; kaut dan giat ialah rangkap vokal.',
      en: 'Boikot (boi-kot) features the diphthong /oi/ within one syllable, while kaut and giat are vowel clusters.',
    },
  },
  {
    id: 'q2-4',
    chapter: 2,
    question: {
      ms: 'Berapakah jumlah suku kata dalam perkataan “keistimewaan”?',
      en: 'How many syllables are in the word “keistimewaan”?',
    },
    options: [
      { ms: '4 suku kata', en: '4 syllables' },
      { ms: '5 suku kata', en: '5 syllables' },
      { ms: '6 suku kata', en: '6 syllables' },
      { ms: '7 suku kata', en: '7 syllables' },
    ],
    correctIndex: 2,
    explanation: {
      ms: 'Pemenggalan suku kata yang tepat ialah: ke · is · ti · me · wa · an (6 suku kata).',
      en: 'The correct syllable breakdown is: ke · is · ti · me · wa · an (6 syllables).',
    },
  },
  {
    id: 'q2-5',
    chapter: 2,
    question: {
      ms: 'Apakah organ pertuturan yang mengawal sama ada udara keluar melalui rongga hidung atau mulut?',
      en: 'Which speech organ controls whether air escapes through the nasal cavity or oral cavity?',
    },
    options: [
      { ms: 'Lelangit keras', en: 'Hard palate' },
      { ms: 'Lelangit lembut (velum)', en: 'Soft palate (velum)' },
      { ms: 'Gusi', en: 'Alveolar ridge' },
      { ms: 'Gigi atas', en: 'Upper teeth' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Apabila lelangit lembut diturunkan, udara dapat masuk ke rongga hidung untuk menghasilkan bunyi sengauan (/m, n, ɲ, ŋ/).',
      en: 'Lowering the soft palate opens the nasal passage, producing nasal consonants (/m, n, ɲ, ŋ/).',
    },
  },
  // BAB 3 (4 questions)
  {
    id: 'q3-1',
    chapter: 3,
    question: {
      ms: 'Apakah tujuan utama teknik membaca “scanning” (imbasan pantas)?',
      en: 'What is the primary purpose of scanning while reading?',
    },
    options: [
      { ms: 'Mendapat gambaran keseluruhan tema teks', en: 'To get the general gist of the text' },
      { ms: 'Mencari maklumat atau fakta khusus dengan cepat', en: 'To quickly locate specific facts or details' },
      { ms: 'Menghafal keseluruhan perenggan', en: 'To memorize whole paragraphs' },
      { ms: 'Menerbitkan buku baharu', en: 'To publish a new book' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Scanning digunakan untuk mengesan tarikh, nama, angka, atau istilah tertentu tanpa membaca setiap perkataan.',
      en: 'Scanning helps locate dates, names, numbers, or specific keywords rapidly.',
    },
  },
  {
    id: 'q3-2',
    chapter: 3,
    question: {
      ms: 'Huruf “Q” dalam strategi membaca SQ3R merujuk kepada...',
      en: 'The letter “Q” in the SQ3R reading strategy stands for...',
    },
    options: [
      { ms: 'Quote (Petikan)', en: 'Quote' },
      { ms: 'Question (Membina soalan)', en: 'Question' },
      { ms: 'Quick (Pantas)', en: 'Quick' },
      { ms: 'Quality (Kualiti)', en: 'Quality' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'SQ3R ialah Survey, Question, Read, Recite, dan Review.',
      en: 'SQ3R stands for Survey, Question, Read, Recite, and Review.',
    },
  },
  {
    id: 'q3-3',
    chapter: 3,
    question: {
      ms: 'Perenggan yang meletakkan ayat topik (isi utama) di awal diikuti huraian dan contoh disebut pola...',
      en: 'A paragraph placing the topic sentence first followed by details follows which pattern?',
    },
    options: [
      { ms: 'Induktif', en: 'Inductive' },
      { ms: 'Deduktif', en: 'Deductive' },
      { ms: 'Kronologi', en: 'Chronological' },
      { ms: 'Perbandingan', en: 'Comparison' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Pola deduktif bermula daripada pernyataan umum (isi utama) kepada fakta khusus (contoh dan huraian).',
      en: 'Deductive paragraphs move from a general claim (topic sentence) to specific supporting details.',
    },
  },
  {
    id: 'q3-4',
    chapter: 3,
    question: {
      ms: 'Pernyataan manakah yang merupakan fakta objektif?',
      en: 'Which statement represents an objective fact?',
    },
    options: [
      { ms: 'Bahasa Melayu ialah bahasa paling indah di dunia.', en: 'Malay is the most beautiful language in the world.' },
      { ms: 'DBP ditubuhkan secara rasmi pada 22 Jun 1956.', en: 'DBP was officially founded on 22 June 1956.' },
      { ms: 'Semua pelajar pasti menyukai puisi klasik.', en: 'All students definitely enjoy classical poetry.' },
      { ms: 'Membaca novel lebih menyeronokkan daripada bermain muzik.', en: 'Reading novels is more fun than playing music.' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Fakta boleh disahkan kebenarannya dengan bukti sejarah atau data rasmi.',
      en: 'Facts can be verified through documented historical records or objective evidence.',
    },
  },
  // BAB 4 (4 questions)
  {
    id: 'q4-1',
    chapter: 4,
    question: {
      ms: 'Apakah peranan utama penanda wacana “Walau bagaimanapun” dalam penulisan esei?',
      en: 'What is the main role of the discourse marker “Walau bagaimanapun” (However) in an essay?',
    },
    options: [
      { ms: 'Menunjukkan pertentangan idea', en: 'To show contrast between ideas' },
      { ms: 'Menunjukkan urutan masa', en: 'To indicate chronological order' },
      { ms: 'Menutup keseluruhan karangan', en: 'To conclude the whole essay' },
      { ms: 'Menambah contoh baharu', en: 'To add a new example' },
    ],
    correctIndex: 0,
    explanation: {
      ms: 'Penanda wacana pertentangan menghubungkan dua penyataan yang berbeza atau berlawanan hala.',
      en: 'Contrastive markers connect statements with differing or opposing viewpoints.',
    },
  },
  {
    id: 'q4-2',
    chapter: 4,
    question: {
      ms: 'Istilah “koheren” dalam penulisan akademik merujuk kepada...',
      en: 'In academic writing, “coherence” refers to...',
    },
    options: [
      { ms: 'Jumlah patah perkataan yang panjang', en: 'Long word count' },
      { ms: 'Kesinambungan dan kesepaduan idea secara logik', en: 'Logical continuity and unity of ideas' },
      { ms: 'Penggunaan tanda baca yang hiasan', en: 'Decorative punctuation marks' },
      { ms: 'Hiasan kulit laporan', en: 'Cover page design' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Koheren memastikan hujah dalam sesuatu esei mengalir tersusun daripada pendahuluan hingga kesimpulan.',
      en: 'Coherence ensures essay arguments flow logically from introduction to conclusion.',
    },
  },
  {
    id: 'q4-3',
    chapter: 4,
    question: {
      ms: 'Manakah antara berikut struktur terbaik bagi satu perenggan isi esei STPM?',
      en: 'Which is the strongest structure for an STPM essay body paragraph?',
    },
    options: [
      { ms: 'Contoh sahaja tanpa ayat topik', en: 'Examples only without a topic sentence' },
      { ms: 'Ayat topik + Huraian + Contoh + Ayat penegas', en: 'Topic sentence + Explanation + Example + Concluding link' },
      { ms: 'Soalan bertalu-talu tanpa jawapan', en: 'Unanswered rhetorical questions' },
      { ms: 'Senarai titik tanpa ayat lengkap', en: 'Bullet points without full sentences' },
    ],
    correctIndex: 1,
    explanation: {
      ms: 'Perenggan matang STPM menggabungkan isi utama, huraian mendalam, bukti/contoh konkrit, dan ayat penegas.',
      en: 'Mature STPM paragraphs integrate topic sentence, analysis, concrete examples, and a concluding link.',
    },
  },
  {
    id: 'q4-4',
    chapter: 4,
    question: {
      ms: 'Antara penanda wacana berikut, yang manakah paling sesuai untuk memulakan perenggan kesimpulan?',
      en: 'Which discourse marker best opens a concluding paragraph?',
    },
    options: [
      { ms: 'Selanjutnya,', en: 'Furthermore,' },
      { ms: 'Tuntasnya,', en: 'In conclusion,' },
      { ms: 'Sebaliknya,', en: 'Conversely,' },
      { ms: 'Umpamanya,', en: 'For instance,' },
    ],
    correctIndex: 1,
    explanation: {
      ms: '“Tuntasnya”, “Kesimpulannya”, dan “Intihanya” sesuai untuk menamatkan perbincangan esei.',
      en: '“Tuntasnya”, “Kesimpulannya”, and “Intihanya” effectively signal the final synthesis.',
    },
  },
];
