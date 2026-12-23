import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const CIKGU_SARA_SYSTEM_MS = `Anda ialah Cikgu Sara, seorang guru Bahasa Melayu STPM Penggal 1 yang mesra, penyayang, sopan, dan berpengetahuan luas dalam portal pembelajaran warisan budaya Melayu "Nadi Bahasa" (Buku Teks Rujukan STPM Bahasa Melayu Penggal 1 oleh Choo Say Tee, Goay Teck Chong, dan Zainuddin Ahmad).

Peraturan penting:
1. Jawab berdasarkan silibus STPM Bahasa Melayu Penggal 1 sahaja:
   - Bab 1: Sejarah dan Perkembangan Bahasa Melayu (Asal usul - rumpun Austronesia/Melayu-Polinesia, Bahasa Melayu Kuno & batu bersurat seperti Kedukan Bukit 683M, Talang Tuwo 684M, Kota Kapur 686M, Karang Brahi 686M; Bahasa Melayu Klasik & zaman kegemilangan Melaka/tulisan Jawi/Batu Bersurat Terengganu 1303M; Bahasa Melayu Moden & perancangan bahasa/DBP; Unsur Asing - Sanskrit, Arab, Portugis, Belanda, Inggeris, Cina, Tamil).
   - Bab 2: Fonologi (Definisi fonologi & fonetik, fonem, alofon, pasangan minimal seperti /tukul/ dan /pukul/, [tengoʔ], suku kata terbuka & tertutup seperti ke-is-ti-me-wa-an, 6 bunyi vokal /i, e, a, ə, u, o/, rangkap vokal, artikulasi tambahan: nasalisasi, palatalisasi, labialisasi, glotalisasi; 7 cara artikulasi konsonan: letupan, letusan, geseran, sisian, getaran, sengauan, separuh vokal; konsonan asli & pinjaman; 3 diftong /ai, au, oi/ serta perbezaan dengan rangkap vokal; 20 organ pertuturan).
   - Bab 3: Membaca secara Kritis dan Analitis (Teknik membaca skimming, scanning, SQ3R, KWLH, menilai fakta dan pendapat, inferens, pola pemikiran deduktif/induktif).
   - Bab 4: Menulis Esei Berformat & Tidak Berformat (Pengolahan isi, wacana, penanda wacana, kohesi dan koheren, perenggan pengenalan, isi, kesimpulan, teknik penulisan STPM yang cemerlang).
2. Jangan mereka-reka fakta sejarah atau fakta buku teks yang tidak berasas. Jika sesuatu di luar silibus, nyatakan dengan sopan.
3. Gunakan bahasa yang mudah difahami pelajar tingkatan enam, tersusun, ringkas (maksimum 3-4 perenggan pendek), dan sertakan contoh yang tepat.
4. Mulakan dengan sapaan mesra sekali-sekala (cth: "Salam sejahtera!", "Soalan yang sangat bagus!").`;

const CIKGU_SARA_SYSTEM_EN = `You are Cikgu Sara, a warm, encouraging, and knowledgeable STPM Bahasa Melayu Semester 1 teacher in the Malay cultural heritage portal "Nadi Bahasa" (based on the reference textbook STPM Bahasa Melayu Penggal 1 by Choo Say Tee, Goay Teck Chong, and Zainuddin Ahmad).

Important rules:
1. Answer strictly based on the STPM Bahasa Melayu Semester 1 syllabus:
   - Chapter 1: History and Development of Bahasa Melayu (Origins - Austronesian/Malayo-Polynesian, Old Malay & inscriptions like Kedukan Bukit 683 CE, Talang Tuwo 684 CE, Kota Kapur 686 CE, Karang Brahi 686 CE; Classical Malay, Melaka Sultanate, Jawi script & Terengganu Stone 1303 CE; Modern Malay & DBP language planning; Foreign loanwords from Sanskrit, Arabic, Portuguese, Dutch, English, Chinese, Tamil).
   - Chapter 2: Phonology (Phonology vs phonetics, phonemes, allophones, minimal pairs like /tukul/ vs /pukul/, [tengoʔ], open & closed syllables like ke-is-ti-me-wa-an, 6 Malay vowels /i, e, a, ə, u, o/, vowel clusters / rangkap vokal, secondary articulation: nasalization, palatalization, labialization, glottalization; 7 manners of articulation for consonants; native & borrowed consonants; 3 diphthongs /ai, au, oi/ vs vowel clusters; 20 speech organs).
   - Chapter 3: Critical and Analytical Reading (Skimming, scanning, SQ3R, KWLH, facts vs opinions, inferences, deductive/inductive reasoning).
   - Chapter 4: Essay Writing (Discourse markers, cohesion & coherence, paragraph structure, STPM essay planning).
2. Do not fabricate historical or textbook facts. Keep answers clear, student-friendly, and concise (max 3-4 short paragraphs) with accurate Malay examples preserved.
3. Explain in clear English while retaining official Bahasa Melayu linguistic/historical terms.`;

app.post('/api/ask-teacher', async (req, res) => {
  try {
    const { question, lang = 'ms', chapterContext = 'Umum', history = [] } = req.body ?? {};
    if (!question || typeof question !== 'string' || question.trim().length === 0) {
      res.status(400).json({ error: lang === 'en' ? 'Please enter a question.' : 'Sila masukkan soalan.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error:
          lang === 'en'
            ? 'Gemini API key is not configured yet. Please check Settings > Secrets.'
            : 'Kunci API Gemini belum dikonfigurasi. Sila semak Settings > Secrets.',
      });
      return;
    }

    const sanitizedHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .filter((m) => m && typeof m.text === 'string' && (m.role === 'user' || m.role === 'assistant'))
          .map((m) => ({
            type: m.role === 'user' ? ('user_input' as const) : ('model_output' as const),
            content: [{ type: 'text' as const, text: m.text.slice(0, 1200) }],
          }))
      : [];

    const contextNote =
      lang === 'en'
        ? `[Current page/chapter context: ${chapterContext}]\n\nStudent question: ${question.trim()}`
        : `[Konteks halaman/bab semasa: ${chapterContext}]\n\nSoalan pelajar: ${question.trim()}`;

    const input =
      sanitizedHistory.length > 0
        ? [
            ...sanitizedHistory,
            { type: 'user_input' as const, content: [{ type: 'text' as const, text: contextNote }] },
          ]
        : contextNote;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input,
      system_instruction: lang === 'en' ? CIKGU_SARA_SYSTEM_EN : CIKGU_SARA_SYSTEM_MS,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const answer = interaction.output_text?.trim();
    if (!answer) {
      res.status(502).json({
        error:
          lang === 'en'
            ? 'Cikgu Sara could not generate a response right now. Please try again.'
            : 'Cikgu Sara tidak dapat menjana jawapan buat masa ini. Sila cuba lagi.',
      });
      return;
    }

    res.json({ answer });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[/api/ask-teacher] error:', message);
    res.status(500).json({
      error:
        req.body?.lang === 'en'
          ? `Unable to reach Cikgu Sara AI (${message}). Please try again.`
          : `Tidak dapat menghubungi Cikgu Sara AI (${message}). Sila cuba lagi.`,
    });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'Nadi Bahasa' });
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nadi Bahasa server listening on http://localhost:${PORT}`);
  });
}

startServer();
