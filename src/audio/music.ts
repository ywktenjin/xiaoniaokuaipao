import type { Theme } from '../game/meta';

type SynthPreset = {
  oscillator: OscillatorType;
  accent: OscillatorType;
  notes: number[];
  noteDuration: number;
  accentOffset: number;
  accentGain: number;
};

const audioTracks: Partial<Record<Theme, string>> = {
  classic: '/audio/classic-flowerbed.ogg',
  sunset: '/audio/desert-travel.ogg'
};

const synthPresets: Record<'mecha' | 'sakura' | 'lava', SynthPreset> = {
  mecha: {
    oscillator: 'sawtooth',
    accent: 'triangle',
    notes: [220, 277.18, 329.63, 392, 329.63, 277.18],
    noteDuration: 0.28,
    accentOffset: 0.14,
    accentGain: 0.32
  },
  sakura: {
    oscillator: 'sine',
    accent: 'triangle',
    notes: [392, 440, 523.25, 587.33, 523.25, 440],
    noteDuration: 0.38,
    accentOffset: 0.19,
    accentGain: 0.2
  },
  lava: {
    oscillator: 'square',
    accent: 'sawtooth',
    notes: [164.81, 196, 220, 164.81, 246.94, 220],
    noteDuration: 0.24,
    accentOffset: 0.12,
    accentGain: 0.34
  }
};

export function createMusicController(initialVolume = 0.38) {
  const state = {
    volume: initialVolume,
    started: false,
    currentTheme: null as Theme | null,
    htmlAudio: null as HTMLAudioElement | null,
    context: null as AudioContext | null,
    masterGain: null as GainNode | null,
    schedulerId: 0 as number | ReturnType<typeof window.setInterval>,
    nextNoteTime: 0,
    noteIndex: 0
  };

  function getAudioContext() {
    const AudioContextCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    if (!state.context) {
      state.context = new AudioContextCtor();
      state.masterGain = state.context.createGain();
      state.masterGain.gain.value = state.volume;
      state.masterGain.connect(state.context.destination);
    }
    return state.context;
  }

  function stopSynthPlayback() {
    if (state.schedulerId) {
      window.clearInterval(state.schedulerId as number);
      state.schedulerId = 0;
    }
  }

  function stopHtmlPlayback() {
    if (!state.htmlAudio) return;
    state.htmlAudio.pause();
    state.htmlAudio.currentTime = 0;
  }

  function scheduleSynthNote(context: AudioContext, preset: SynthPreset, when: number, frequency: number) {
    if (!state.masterGain) return;

    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = preset.oscillator;
    osc.frequency.setValueAtTime(frequency, when);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.055, when + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + preset.noteDuration);
    osc.connect(gain);
    gain.connect(state.masterGain);
    osc.start(when);
    osc.stop(when + preset.noteDuration + 0.02);

    const accent = context.createOscillator();
    const accentGain = context.createGain();
    const accentTime = when + preset.accentOffset;
    accent.type = preset.accent;
    accent.frequency.setValueAtTime(frequency * 2, accentTime);
    accentGain.gain.setValueAtTime(0.0001, accentTime);
    accentGain.gain.exponentialRampToValueAtTime(0.055 * preset.accentGain, accentTime + 0.01);
    accentGain.gain.exponentialRampToValueAtTime(0.0001, accentTime + preset.noteDuration * 0.6);
    accent.connect(accentGain);
    accentGain.connect(state.masterGain);
    accent.start(accentTime);
    accent.stop(accentTime + preset.noteDuration * 0.62);
  }

  function startSynthPlayback(theme: 'mecha' | 'sakura' | 'lava') {
    const context = getAudioContext();
    const preset = synthPresets[theme];
    if (!context || !preset) return;

    stopSynthPlayback();
    state.nextNoteTime = context.currentTime + 0.04;
    state.noteIndex = 0;

    const scheduler = () => {
      while (state.nextNoteTime < context.currentTime + 0.24) {
        const note = preset.notes[state.noteIndex % preset.notes.length];
        scheduleSynthNote(context, preset, state.nextNoteTime, note);
        state.nextNoteTime += preset.noteDuration;
        state.noteIndex += 1;
      }
    };

    scheduler();
    state.schedulerId = window.setInterval(scheduler, 120);
  }

  function setVolume(nextVolume: number) {
    state.volume = nextVolume;
    if (state.htmlAudio) {
      state.htmlAudio.volume = nextVolume;
    }
    if (state.masterGain) {
      state.masterGain.gain.value = nextVolume;
    }
  }

  function switchTheme(theme: Theme) {
    state.currentTheme = theme;

    if (!state.started) {
      setVolume(state.volume);
      return;
    }

    stopHtmlPlayback();
    stopSynthPlayback();

    const audioUrl = audioTracks[theme];
    if (audioUrl) {
      const audio = state.htmlAudio ?? new Audio();
      audio.src = audioUrl;
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = state.volume;
      state.htmlAudio = audio;
      void audio.play().catch(() => undefined);
      return;
    }

    if (state.htmlAudio) {
      state.htmlAudio.removeAttribute('src');
      state.htmlAudio.load();
    }

    if (theme === 'mecha' || theme === 'sakura' || theme === 'lava') {
      startSynthPlayback(theme);
    }
  }

  function ensurePlayback(theme: Theme) {
    state.started = true;
    const context = getAudioContext();
    if (context && context.state === 'suspended') {
      void context.resume().catch(() => undefined);
    }
    switchTheme(theme);
  }

  return {
    ensurePlayback,
    setVolume,
    switchTheme
  };
}
