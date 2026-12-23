import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, Volume2, X, Loader2, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/syllabus';
import { audioEngine } from '../lib/audioEngine';
import type { Language } from '../types';

interface CikguSaraAvatarProps {
  speaking?: boolean;
  size?: 'sm' | 'md' | 'lg';
  mood?: 'welcome' | 'explain' | 'happy';
}

export const CikguSaraAvatar: React.FC<CikguSaraAvatarProps> = ({
  speaking = false,
  size = 'md',
}) => {
  const dim = size === 'sm' ? 'h-12 w-12' : size === 'lg' ? 'h-48 w-36' : 'h-24 w-24';
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-2xl border-2 border-[#E0BF5A]/70 bg-gradient-to-b from-[#8CC4E8] to-[#1A4785] shadow-md ${dim} ${
        speaking ? 'ring-4 ring-[#E0BF5A]/45' : ''
      }`}
    >
      {!failed ? (
        <img
          src={IMAGES.cikguSara}
          alt="Cikgu Sara"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover object-top transition-transform duration-300 ${
            speaking ? 'scale-[1.03]' : ''
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-white font-display text-xl font-bold">
          CS
        </div>
      )}
      {/* Subtle lip-sync speaking wave indicator at bottom */}
      {speaking && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-[#0B1D3A]/75 py-1">
          <span className="h-2.5 w-1 rounded-full bg-[#E0BF5A] animate-lip-sync" />
          <span
            className="h-3.5 w-1 rounded-full bg-white animate-lip-sync"
            style={{ animationDelay: '0.07s' }}
          />
          <span
            className="h-2.5 w-1 rounded-full bg-[#E0BF5A] animate-lip-sync"
            style={{ animationDelay: '0.14s' }}
          />
        </div>
      )}
    </div>
  );
};

interface ChatMsg {
  role: 'user' | 'assistant';
  text: string;
}

interface CikguSaraDrawerProps {
  lang: Language;
  chapterContext: string;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

export const CikguSaraDrawer: React.FC<CikguSaraDrawerProps> = ({
  lang,
  chapterContext,
  isOpen,
  onToggle,
}) => {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'assistant',
      text:
        lang === 'en'
          ? 'Salam sejahtera! I am Cikgu Sara. Ask me anything about STPM Bahasa Melayu Semester 1—Old Malay, Phonology, diphthongs, critical reading, or essay writing!'
          : 'Salam sejahtera! Saya Cikgu Sara. Tanyalah apa sahaja tentang STPM Bahasa Melayu Penggal 1—sejarah bahasa, fonologi, vokal, diftong, membaca kritis, atau penulisan esei!',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return audioEngine.onSpeakingChange((val) => setIsSpeaking(val));
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const quickPrompts =
    lang === 'en'
      ? [
          'What is the difference between Old Malay and Classical Malay?',
          'How are Malay vowel sounds produced?',
          'Why can /k/ become [ʔ] in [tengoʔ]?',
          'What is the difference between diphthong and vowel cluster?',
        ]
      : [
          'Apakah maksud Bahasa Melayu Kuno?',
          'Apakah perbezaan Bahasa Melayu Klasik dengan Bahasa Melayu Moden?',
          'Bagaimanakah bunyi vokal dihasilkan?',
          'Apakah perbezaan diftong dengan rangkap vokal?',
        ];

  const handleSend = async (promptText?: string) => {
    const q = (promptText ?? input).trim();
    if (!q || loading) return;
    audioEngine.playClick();
    setError(null);
    setInput('');
    const nextHistory = [...messages, { role: 'user' as const, text: q }];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const res = await fetch('/api/ask-teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          lang,
          chapterContext,
          history: messages.slice(-6),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          data.error ||
            (lang === 'en' ? 'Could not reach Cikgu Sara.' : 'Tidak dapat menghubungi Cikgu Sara.'),
        );
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.answer }]);
        audioEngine.speak(data.answer, lang);
      }
    } catch {
      setError(
        lang === 'en'
          ? 'Network error. Please try again.'
          : 'Ralat rangkaian. Sila cuba sebentar lagi.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Teacher Button */}
      <button
        type="button"
        onClick={() => {
          audioEngine.playClick();
          onToggle(!isOpen);
        }}
        className="fixed right-5 bottom-20 z-40 flex items-center gap-2.5 rounded-full border border-[#E0BF5A]/70 bg-[#0B1D3A] py-1.5 pl-1.5 pr-4 text-white shadow-xl transition hover:bg-[#163C72] md:right-6 md:bottom-22"
        aria-label="Cikgu Sara AI"
      >
        <CikguSaraAvatar size="sm" speaking={isSpeaking} />
        <div className="text-left leading-tight">
          <div className="text-xs font-semibold text-[#E0BF5A]">Cikgu Sara</div>
          <div className="text-[11px] text-[#E6F2FA]">
            {lang === 'en' ? 'Ask Teacher' : 'Tanya Cikgu'}
          </div>
        </div>
        <MessageCircle className="h-4 w-4 text-[#8CC4E8]" />
      </button>

      {/* AI Teacher Chat Drawer */}
      {isOpen && (
        <div className="fixed right-4 bottom-36 z-50 flex h-[min(560px,72vh)] w-[min(410px,92vw)] flex-col overflow-hidden rounded-2xl border border-[#8CC4E8]/60 bg-white shadow-2xl md:right-6 md:bottom-38">
          <div className="flex items-center justify-between bg-gradient-to-r from-[#0B1D3A] to-[#1A4785] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <CikguSaraAvatar size="sm" speaking={isSpeaking} />
              <div>
                <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                  Cikgu Sara AI
                  <Sparkles className="h-3.5 w-3.5 text-[#E0BF5A]" />
                </h3>
                <p className="text-[11px] text-[#C8E4F8]">
                  {lang === 'en' ? 'STPM Bahasa Melayu Guide' : 'Pembimbing STPM Bahasa Melayu'} ·{' '}
                  {chapterContext}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                audioEngine.stopNarration();
                onToggle(false);
              }}
              className="rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F3F8FC] p-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-[#163C72] text-white'
                      : 'border border-[#CFE3F4] bg-white text-[#0B1D3A] shadow-sm'
                  }`}
                >
                  {m.text}
                  {m.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        audioEngine.speak(m.text, lang);
                      }}
                      className="mt-2 flex items-center gap-1 text-[11px] font-medium text-[#1A4785] hover:underline"
                    >
                      <Volume2 className="h-3 w-3" />
                      {lang === 'en' ? 'Listen' : 'Dengar'}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#1A4785]">
                <Loader2 className="h-4 w-4 animate-spin" />
                {lang === 'en' ? 'Cikgu Sara is thinking...' : 'Cikgu Sara sedang menyediakan jawapan...'}
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                {error}
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-medium text-[#3B82B8]">
                  {lang === 'en' ? 'Suggested questions:' : 'Contoh soalan:'}
                </p>
                {quickPrompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleSend(p)}
                    className="block w-full rounded-xl border border-[#C6DFF2] bg-white px-3 py-2 text-left text-xs text-[#123261] transition hover:border-[#3B82B8] hover:bg-[#E7F2FA]"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 border-t border-[#D6E6F2] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'en' ? 'Ask Cikgu Sara...' : 'Tanya Cikgu Sara di sini...'
              }
              className="flex-1 rounded-full bg-[#F1F6FA] px-4 py-2 text-sm text-[#0B1D3A] outline-none ring-1 ring-transparent focus:ring-[#3B82B8]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#163C72] text-white transition hover:bg-[#0B1D3A] disabled:opacity-40"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
