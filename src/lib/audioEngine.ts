import type { Language } from '../types';

class HeritageAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  public unlocked = false;
  public bgmEnabled = true;
  public sfxEnabled = true;
  public narrationEnabled = true;
  public volume = 0.72;

  private bgmTimer: number | null = null;
  private ambienceNode: AudioBufferSourceNode | null = null;
  private ambienceFilter: BiquadFilterNode | null = null;
  private birdTimer: number | null = null;
  private isSpeaking = false;
  private speakingListeners: Set<(speaking: boolean) => void> = new Set();
  private stateListeners: Set<() => void> = new Set();

  public onSpeakingChange(cb: (speaking: boolean) => void) {
    this.speakingListeners.add(cb);
    return () => {
      this.speakingListeners.delete(cb);
    };
  }

  public onStateChange(cb: () => void) {
    this.stateListeners.add(cb);
    return () => {
      this.stateListeners.delete(cb);
    };
  }

  private emitSpeaking(val: boolean) {
    this.isSpeaking = val;
    this.speakingListeners.forEach((cb) => cb(val));
  }

  private emitState() {
    this.stateListeners.forEach((cb) => cb());
  }

  public getIsSpeaking() {
    return this.isSpeaking;
  }

  public ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = this.bgmEnabled ? 0.22 : 0;
      this.bgmGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxEnabled ? 0.75 : 0;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.unlocked = true;
    this.playClick();
    if (this.bgmEnabled) {
      this.startAmbienceLoop();
    }
    this.emitState();
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
    this.emitState();
  }

  public toggleBgm() {
    this.bgmEnabled = !this.bgmEnabled;
    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.setTargetAtTime(this.bgmEnabled ? 0.22 : 0, this.ctx.currentTime, 0.08);
    }
    if (this.bgmEnabled && this.unlocked) {
      this.startAmbienceLoop();
    } else if (!this.bgmEnabled) {
      this.stopAmbienceLoop();
    }
    this.emitState();
  }

  public toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.sfxEnabled ? 0.75 : 0, this.ctx.currentTime, 0.04);
    }
    if (this.sfxEnabled) {
      this.playClick();
    }
    this.emitState();
  }

  public toggleNarration() {
    this.narrationEnabled = !this.narrationEnabled;
    if (!this.narrationEnabled) {
      this.stopNarration();
    }
    this.emitState();
  }

  private createNoiseBuffer(ctx: AudioContext, seconds: number) {
    const length = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0,
      b1 = 0,
      b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.02) * 0.55;
    }
    return buffer;
  }

  // Pleasant soft wooden/bamboo chime click for every button & interaction
  public playClick() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.055);
    osc2.frequency.setValueAtTime(1320, now);
    osc2.frequency.exponentialRampToValueAtTime(880, now + 0.04);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.085);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 0.095);
    osc2.stop(now + 0.095);
  }

  // Soft cinematic cloud wind + whoosh transition
  public playCloudWhoosh() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(ctx, 1.9);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.6;
    filter.frequency.setValueAtTime(220, now);
    filter.frequency.exponentialRampToValueAtTime(980, now + 0.65);
    filter.frequency.exponentialRampToValueAtTime(240, now + 1.8);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.45);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.85);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
    src.stop(now + 1.9);

    // Subtle soft gold shimmer chord
    [392, 493.88, 587.33].forEach((freq, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, now + idx * 0.09);
      g.gain.setValueAtTime(0.001, now + idx * 0.09);
      g.gain.linearRampToValueAtTime(0.05, now + idx * 0.09 + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 1.6);
      o.connect(g);
      g.connect(this.sfxGain!);
      o.start(now + idx * 0.09);
      o.stop(now + 1.65);
    });
  }

  // Soft paper/manuscript rustle sound
  public playPaperFlip() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(ctx, 0.35);
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(3200, now + 0.14);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
    src.stop(now + 0.28);
  }

  // Subtle carved stone movement for Batu Bersurat
  public playStoneSlide() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(ctx, 0.7);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.linearRampToValueAtTime(160, now + 0.65);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
    src.stop(now + 0.7);
  }

  // Running footsteps sequence when historical characters sprint right -> left
  public playRunningFootsteps() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    for (let i = 0; i < 10; i++) {
      const t = now + i * 0.17;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const pitch = i % 2 === 0 ? 115 : 95;
      osc.frequency.setValueAtTime(pitch, t);
      osc.frequency.exponentialRampToValueAtTime(48, t + 0.065);

      const amp = Math.sin((i / 9) * Math.PI) * 0.22 + 0.05;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(amp, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.09);
    }
  }

  // Positive melodic chime (correct answer / mission complete)
  public playSuccess() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.075;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.42);
      o.connect(g);
      g.connect(this.sfxGain!);
      o.start(t);
      o.stop(t + 0.45);
    });
  }

  // Gentle wrong answer cue
  public playWrong() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    [290, 240].forEach((freq, idx) => {
      const t = now + idx * 0.12;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o.connect(g);
      g.connect(this.sfxGain!);
      o.start(t);
      o.stop(t + 0.24);
    });
  }

  // Tropical bird chirp
  public playBirdChirp() {
    if (!this.sfxEnabled && !this.bgmEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.bgmGain) return;
    const now = ctx.currentTime;
    const base = 2100 + Math.random() * 900;

    for (let i = 0; i < 2; i++) {
      const t = now + i * 0.14;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(base * 1.28, t + 0.06);
      osc.frequency.exponentialRampToValueAtTime(base * 0.92, t + 0.11);
      g.gain.setValueAtTime(0.0005, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 0.12);
      osc.connect(g);
      g.connect(this.bgmGain);
      osc.start(t);
      osc.stop(t + 0.13);
    }
  }

  // Gentle resonant vowel/diphthong sound synthesizer (formant-style preview)
  public playFormantSound(
    f1Start: number,
    f2Start: number,
    f1End?: number,
    f2End?: number,
    spokenText?: string,
    lang: Language = 'ms',
  ) {
    const ctx = this.ensureContext();
    if (ctx && this.sfxGain && this.sfxEnabled) {
      const now = ctx.currentTime;
      const dur = 0.52;
      const source = ctx.createOscillator();
      source.type = 'sawtooth';
      source.frequency.setValueAtTime(195, now);

      const b1 = ctx.createBiquadFilter();
      b1.type = 'bandpass';
      b1.Q.value = 5.5;
      b1.frequency.setValueAtTime(f1Start, now);
      if (f1End) b1.frequency.linearRampToValueAtTime(f1End, now + dur * 0.85);

      const b2 = ctx.createBiquadFilter();
      b2.type = 'bandpass';
      b2.Q.value = 7;
      b2.frequency.setValueAtTime(f2Start, now);
      if (f2End) b2.frequency.linearRampToValueAtTime(f2End, now + dur * 0.85);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      source.connect(b1);
      source.connect(b2);
      b1.connect(gain);
      b2.connect(gain);
      gain.connect(this.sfxGain);
      source.start(now);
      source.stop(now + dur + 0.04);
    }

    if (spokenText && this.narrationEnabled) {
      setTimeout(() => {
        this.speak(spokenText, lang);
      }, 280);
    }
  }

  // Gentle Malay pentatonic gamelan/angklung background melody + flowing river breeze
  public startAmbienceLoop() {
    if (!this.bgmEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.bgmGain) return;

    if (!this.ambienceNode) {
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 4.0);
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 340;
      filter.Q.value = 0.7;

      const g = ctx.createGain();
      g.gain.value = 0.14;

      src.connect(filter);
      filter.connect(g);
      g.connect(this.bgmGain);
      src.start();
      this.ambienceNode = src;
      this.ambienceFilter = filter;
    }

    if (this.bgmTimer === null) {
      // Soft pentatonic Pelog/Slendro-inspired soothing notes (D major pentatonic / Malay traditional feel)
      const scale = [293.66, 329.63, 369.99, 440, 493.88, 587.33];
      let step = 0;
      const pattern = [0, 2, 3, 4, 3, 2, 1, 0, 2, 4, 5, 3];
      this.bgmTimer = window.setInterval(() => {
        if (!this.bgmEnabled || !this.ctx || !this.bgmGain || this.ctx.state !== 'running') return;
        const now = this.ctx.currentTime;
        const freq = scale[pattern[step % pattern.length]];
        step++;

        const o = this.ctx.createOscillator();
        const o2 = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o2.type = 'triangle';
        o.frequency.setValueAtTime(freq, now);
        o2.frequency.setValueAtTime(freq * 2, now);

        const peak = this.isSpeaking ? 0.032 : 0.07;
        g.gain.setValueAtTime(0.0005, now);
        g.gain.linearRampToValueAtTime(peak, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0004, now + 1.6);

        o.connect(g);
        o2.connect(g);
        g.connect(this.bgmGain);
        o.start(now);
        o2.start(now);
        o.stop(now + 1.65);
        o2.stop(now + 1.65);

        if (this.ambienceFilter) {
          this.ambienceFilter.frequency.setTargetAtTime(280 + Math.sin(step * 0.6) * 110, now, 0.8);
        }
      }, 1500);
    }

    if (this.birdTimer === null) {
      this.birdTimer = window.setInterval(() => {
        if (!this.bgmEnabled || !this.ctx || this.ctx.state !== 'running') return;
        if (Math.random() > 0.45) {
          this.playBirdChirp();
        }
      }, 4800);
    }
  }

  public stopAmbienceLoop() {
    if (this.bgmTimer !== null) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.birdTimer !== null) {
      clearInterval(this.birdTimer);
      this.birdTimer = null;
    }
    if (this.ambienceNode) {
      try {
        this.ambienceNode.stop();
      } catch {
        // already stopped
      }
      this.ambienceNode.disconnect();
      this.ambienceNode = null;
      this.ambienceFilter = null;
    }
  }

  public speak(text: string, lang: Language = 'ms') {
    if (!this.narrationEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'en' ? 'en-US' : 'ms-MY';
      utter.rate = 0.96;
      utter.pitch = 1.06;
      utter.volume = Math.max(0.2, this.volume);

      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find((v) =>
        lang === 'en'
          ? v.lang.toLowerCase().startsWith('en') && /female|samantha|karen|victoria|zira/i.test(v.name)
          : v.lang.toLowerCase().startsWith('ms') || v.lang.toLowerCase().startsWith('id'),
      );
      if (preferred) utter.voice = preferred;

      utter.onstart = () => this.emitSpeaking(true);
      utter.onend = () => this.emitSpeaking(false);
      utter.onerror = () => this.emitSpeaking(false);

      // Fallback safety for browsers where speech synthesis events don't fire cleanly
      window.speechSynthesis.speak(utter);
      this.emitSpeaking(true);
      window.setTimeout(() => {
        if (!window.speechSynthesis.speaking) {
          this.emitSpeaking(false);
        }
      }, 600);
    } catch {
      this.emitSpeaking(false);
    }
  }

  public stopNarration() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    this.emitSpeaking(false);
  }
}

export const audioEngine = new HeritageAudioEngine();
