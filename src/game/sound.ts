// Every sound is made here from oscillators and noise: a hoedown on a ballroom harpsichord that speeds up
// with the ride, the rug rushing over the floor, the crowd, and each bump, yank and grab.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'windUp' | 'yank' | 'dodge' | 'miss' | 'hop' | 'land' | 'buck' | 'creak' | 'thud' | 'bump' | 'clear' | 'fall' | 'skid' | 'win' | 'tick' | 'held' | 'saved' | 'join' | 'moo' | 'quake' | 'step' | 'yelp' | 'whisk' | 'rank';

export interface SoundState {
  /** A round is being ridden: the band plays out loud. */
  playing: boolean;
  /** 0 to 1 through the round. */
  progress: number;
  /** 0 to 1: how fast the rug is going. */
  rush: number;
  /** 0 to 1: how near the rider is to falling. */
  danger: number;
  /** 0 to 1: how loud the crowd is. */
  cheer: number;
  /** How far the joke has gone, 0 to 4: more voices heave, and the band goes up a key each time. */
  act: number;
}

export interface Sound {
  update(state: SoundState): void;
  play(name: SoundName): void;
  /** A moon grabbed: higher with every one in a row. */
  grab(combo: number, gold: boolean): void;
}

const G = 196;
const note = (semitones: number): number => G * Math.pow(2, semitones / 12);
// Eight bars, two chords to a line: G, C, G, D, G, C, D, G as root positions in semitones over G.
const CHORDS: ReadonlyArray<readonly number[]> = [
  [0, 4, 7, 12], [5, 9, 12, 17], [0, 4, 7, 12], [7, 11, 14, 19], [0, 4, 7, 16], [5, 9, 12, 17], [7, 11, 14, 17], [0, 7, 12, 16],
];
const ROLL: readonly number[] = [0, 2, 3, 1, 2, 3, 1, 3];
// The tune over the top, one row a bar, eight steps each. 99 is a rest.
const TUNE: ReadonlyArray<readonly number[]> = [
  [12, 99, 16, 14, 12, 99, 7, 9], [17, 99, 16, 17, 21, 99, 17, 99], [19, 99, 16, 12, 14, 16, 12, 99], [14, 99, 11, 14, 19, 99, 18, 17],
  [16, 16, 12, 99, 16, 16, 19, 99], [21, 99, 17, 21, 24, 21, 17, 99], [23, 19, 14, 19, 18, 14, 11, 14], [12, 99, 12, 12, 12, 99, 99, 99],
];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  // By the last act a heave is six voices, a band and a boom: this keeps it loud without breaking up.
  const limit = ctx.createDynamicsCompressor();
  limit.threshold.value = -10;
  limit.ratio.value = 12;
  limit.attack.value = 0.003;
  limit.release.value = 0.16;
  // Loud, then rounded off: the curve bends the very top of a wave over, so nothing can crackle.
  const level = ctx.createGain();
  level.gain.value = 1.3;
  const bend = ctx.createWaveShaper();
  const curve = new Float32Array(1025);
  for (let i = 0; i < curve.length; i += 1) { const v = (i / 512 - 1) * 1.25; curve[i] = Math.tanh(v) * 1.08; }
  bend.curve = curve;
  dry.connect(limit).connect(level).connect(bend).connect(out);

  // The ballroom's echo: a burst of dying noise.
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 1.5), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.22;
  room.connect(wet).connect(limit);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grains = noise.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;

  const bed = (kind: BiquadFilterType, frequency: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(dry);
    source.start();
    return { gain, filter };
  };
  const rush = bed('bandpass', 500, 0.6);
  const crowd = bed('bandpass', 950, 0.9);

  const band = ctx.createGain();
  band.gain.value = 0;
  band.connect(dry);
  const bandRoom = ctx.createGain();
  bandRoom.gain.value = 0.5;
  band.connect(bandRoom).connect(room);

  const tone = (type: OscillatorType, from: number, to: number, at: number, long: number, peak: number, into: AudioNode = dry, attack = 0.006, echo = 0.4) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + long);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + long);
    osc.connect(gain).connect(into);
    if (into === dry && echo > 0) { const send = ctx.createGain(); send.gain.value = echo; gain.connect(send).connect(room); }
    osc.start(at);
    osc.stop(at + long + 0.03);
  };
  const hiss = (kind: BiquadFilterType, from: number, to: number, at: number, long: number, peak: number, into: AudioNode = dry, attack = 0.004, q = 0.9) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, at + long);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + long);
    source.connect(filter).connect(gain).connect(into);
    source.start(at, Math.random());
    source.stop(at + long + 0.03);
  };
  /** A cartoon voice: a buzz through two vowels, sliding from one pitch to the next. */
  const voice = (pitches: readonly number[], vowels: ReadonlyArray<readonly [number, number]>, at: number, long: number, peak: number) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + 0.04);
    gain.gain.setValueAtTime(peak, at + long * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + long);
    pitches.forEach((p, i) => { const t = at + (long * i) / Math.max(1, pitches.length - 1); if (i === 0) osc.frequency.setValueAtTime(p, t); else osc.frequency.linearRampToValueAtTime(p, t); });
    for (const formant of [0, 1]) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 6;
      vowels.forEach((vowel, i) => { const t = at + (long * i) / Math.max(1, vowels.length - 1); const f = formant === 0 ? vowel[0] : vowel[1]; if (i === 0) filter.frequency.setValueAtTime(f, t); else filter.frequency.linearRampToValueAtTime(f, t); });
      osc.connect(filter).connect(gain);
    }
    gain.connect(dry);
    gain.connect(room);
    osc.start(at);
    osc.stop(at + long + 0.05);
  };

  const pluck = (pitch: number, at: number, peak: number, long = 0.32) => {
    tone('sawtooth', note(pitch + key), note(pitch + key), at, long, peak, band, 0.003);
    tone('square', note(pitch + 12 + key), note(pitch + 12 + key), at, long * 0.6, peak * 0.35, band, 0.003);
  };

  let act = 0;
  let key = 0;
  let step = 0;
  let nextStep = 0;
  let wasPlaying = false;

  return {
    update(state) {
      act = state.act;
      const now = ctx.currentTime;
      rush.gain.gain.setTargetAtTime(state.rush * (state.playing ? 0.17 : 0.05), now, 0.12);
      rush.filter.frequency.setTargetAtTime(320 + state.rush * 700 + state.danger * 500, now, 0.12);
      crowd.gain.gain.setTargetAtTime(0.016 + state.cheer * 0.24, now, 0.09);
      crowd.filter.frequency.setTargetAtTime(700 + state.cheer * 700, now, 0.12);
      band.gain.setTargetAtTime(state.playing ? 1.5 : 0.62, now, 0.15);
      if (state.playing !== wasPlaying) { wasPlaying = state.playing; if (state.playing) step = 0; }
      key = state.playing ? act * 2 : 0;
      if (ctx.state !== 'running') return;
      if (nextStep < now - 0.4) nextStep = now + 0.03;
      const beat = 60 / (state.playing ? 138 + state.progress * 62 : 104);
      while (nextStep < now + 0.13) {
        const bar = Math.floor(step / 8) % CHORDS.length;
        const at = nextStep;
        const s = step % 8;
        const chord = CHORDS[bar];
        pluck(chord[ROLL[s] % chord.length], at, 0.075);
        if (s % 4 === 0) tone('triangle', note(chord[0] - 24 + key), note(chord[0] - 24 + key), at, 0.3, 0.32, band);
        if (s % 4 === 2 && state.playing) tone('triangle', note(chord[0] - 17 + key), note(chord[0] - 17 + key), at, 0.22, 0.24, band);
        if (state.playing) {
          if (s % 2 === 0) tone('sine', 120, 42, at, 0.14, s % 4 === 0 ? 0.42 : 0.2, band);
          if (s % 4 === 2) hiss('bandpass', 1700, 1500, at, 0.1, 0.2, band);
          hiss('highpass', 7000, 7000, at, 0.035, 0.035 + state.progress * 0.03, band);
          // The fiddle joins once the first moons are past.
          const tune = TUNE[bar][s];
          if (tune !== 99 && (step >= 16 || s > 7)) {
            tone('sawtooth', note(tune + 12 + key) * 0.985, note(tune + 12 + key), at, beat * 0.62, 0.06, band, 0.02);
            tone('sawtooth', note(tune + 12 + key) * 1.004, note(tune + 12 + key) * 1.004, at, beat * 0.55, 0.035, band, 0.02);
          }
        }
        step += 1;
        nextStep += beat / 2;
      }
    },
    grab(combo, gold) {
      const now = ctx.currentTime + 0.003;
      hiss('highpass', 2600, 5200, now, 0.12, 0.2);
      const base = 12 + [0, 2, 4, 7, 9, 12][Math.min(5, combo)];
      [0, 4, 7].forEach((n, i) => tone('triangle', note(base + n), note(base + n), now + i * 0.045, 0.34, 0.2));
      if (gold) [12, 16, 19, 24].forEach((n, i) => tone('square', note(base + n), note(base + n), now + 0.12 + i * 0.05, 0.3, 0.05));
    },
    play(name) {
      const now = ctx.currentTime + 0.003;
      if (name === 'windUp') {
        voice([170, 240, 330], [[480, 1200], [620, 1500]], now, 0.75, 0.2);
        hiss('bandpass', 240, 900, now, 0.75, 0.1, dry, 0.5, 5);
        // Everyone on the rope joins the groan, each a little lower.
        for (let i = 0; i < act; i += 1) voice([150 - i * 22, 205 - i * 26, 270 - i * 34], [[420, 1000], [560, 1300]], now + 0.03 * i, 0.72, 0.1);
      } else if (name === 'yank') {
        voice([420, 520, 250], [[700, 1700], [900, 1400]], now, 0.34, 0.34);
        hiss('bandpass', 3200, 500, now, 0.2, 0.5);
        tone('sine', 160, 45, now, 0.28 + act * 0.05, 0.6);
        for (let i = 0; i < act; i += 1) voice([330 - i * 55, 400 - i * 64, 190 - i * 28], [[700, 1300], [820, 1200]], now + 0.02 + i * 0.025, 0.36, 0.17);
      } else if (name === 'dodge') {
        tone('sine', 500, 1700, now, 0.3, 0.22);
        voice([300, 620, 760, 420], [[300, 2300], [300, 2300], [760, 1200], [760, 1200]], now + 0.05, 0.75, 0.32);
      } else if (name === 'miss') {
        tone('triangle', 300, 170, now, 0.22, 0.13);
      } else if (name === 'hop') {
        tone('sine', 190, 640, now, 0.24, 0.3);
        tone('triangle', 95, 320, now, 0.2, 0.16);
      } else if (name === 'land') {
        tone('sine', 130, 50, now, 0.16, 0.45);
        hiss('lowpass', 900, 200, now, 0.12, 0.3);
      } else if (name === 'buck') {
        tone('sine', 92, 44, now, 0.17, 0.32, dry, 0.006, 0.1);
        hiss('lowpass', 700, 180, now, 0.12, 0.16);
      } else if (name === 'creak') {
        voice([330, 470, 460, 250], [[420, 1900], [420, 1900], [600, 1100], [480, 1200]], now + 0.05, 0.62, 0.26);
        for (let i = 0; i < 7; i += 1) tone('sawtooth', 210 - i * 14 + Math.random() * 24, 120, now + i * 0.085, 0.07, 0.11);
      } else if (name === 'thud') {
        tone('sine', 95, 28, now, 0.55, 0.75);
        tone('triangle', 240, 520, now + 0.05, 0.16, 0.16);
        tone('triangle', 200, 430, now + 0.24, 0.13, 0.09);
        hiss('lowpass', 1100, 110, now, 0.4, 0.6);
      } else if (name === 'bump') {
        tone('square', 210, 60, now, 0.24, 0.2);
        tone('sine', 120, 38, now, 0.3, 0.7);
        voice([520, 380], [[800, 1300], [600, 1000]], now + 0.03, 0.26, 0.24);
      } else if (name === 'clear') {
        tone('triangle', note(19), note(24), now, 0.24, 0.2);
      } else if (name === 'fall') {
        // The slide whistle, all the way down.
        tone('sine', 1500, 190, now, 0.75, 0.3, dry, 0.02);
        voice([560, 700, 300], [[800, 1250], [820, 1300], [500, 900]], now + 0.03, 0.7, 0.28);
      } else if (name === 'skid') {
        tone('sine', 110, 34, now, 0.35, 0.8);
        hiss('bandpass', 2300, 500, now + 0.04, 0.85, 0.42, dry, 0.02, 2);
        [0, -1, -2, -3].forEach((n, i) => tone('sawtooth', note(n * 1 - 5), note(n - 5.6), now + 0.35 + i * 0.2, i === 3 ? 0.7 : 0.19, 0.13));
      } else if (name === 'win') {
        [0, 4, 7, 12, 7, 12, 16, 19].forEach((n, i) => { tone('sawtooth', note(n + 12), note(n + 12), now + i * 0.1, i === 7 ? 1.1 : 0.2, 0.11); tone('triangle', note(n), note(n), now + i * 0.1, 0.3, 0.2); });
        voice([300, 640, 820, 420], [[300, 2300], [300, 2300], [760, 1200], [760, 1200]], now + 0.5, 1.1, 0.34);
      } else if (name === 'held') {
        [7, 12].forEach((n, i) => tone('triangle', note(n + 12 + key), note(n + 12 + key), now + i * 0.07, 0.2, 0.16));
      } else if (name === 'saved') {
        tone('sine', 420, 1250, now, 0.22, 0.2);
        [12, 16, 19].forEach((n, i) => tone('square', note(n + 12), note(n + 12), now + 0.1 + i * 0.05, 0.2, 0.05));
      } else if (name === 'join') {
        // A wrong-footed fanfare, higher for each newcomer.
        [0, 0, 7, 12].forEach((n, i) => { tone('sawtooth', note(n + act * 2), note(n + act * 2), now + i * 0.09, i === 3 ? 0.42 : 0.1, 0.13); tone('square', note(n + 7 + act * 2), note(n + 7 + act * 2), now + i * 0.09, i === 3 ? 0.42 : 0.1, 0.06); });
        hiss('highpass', 5000, 2500, now + 0.27, 0.7, 0.2);
      } else if (name === 'moo') {
        voice([118, 150, 146, 92], [[300, 800], [560, 1050], [520, 900], [300, 700]], now + 0.25, 1.15, 0.5);
        voice([59, 75, 73, 46], [[260, 700], [420, 900], [420, 900], [260, 700]], now + 0.25, 1.15, 0.4);
      } else if (name === 'quake') {
        tone('sine', 70, 20, now, 1.1, 0.95);
        hiss('lowpass', 700, 70, now, 0.9, 0.8);
        voice([300, 340, 180], [[700, 1100], [800, 1200], [600, 1000]], now + 0.12, 0.9, 0.34);
      } else if (name === 'yelp') {
        voice([360, 720, 560, 640], [[420, 900], [800, 1250], [760, 1200], [500, 900]], now, 0.42, 0.3);
      } else if (name === 'whisk') {
        hiss('bandpass', 900, 3400, now, 0.16, 0.12, dry, 0.05, 2);
      } else if (name === 'rank') {
        [0, 4, 7, 12, 16].forEach((n, i) => { tone('square', note(n + 12 + key), note(n + 12 + key), now + i * 0.06, i === 4 ? 0.5 : 0.12, 0.09); tone('triangle', note(n + key), note(n + key), now + i * 0.06, 0.3, 0.16); });
        hiss('highpass', 4200, 7000, now + 0.24, 0.6, 0.16);
      } else if (name === 'step') {
        tone('sine', 64, 28, now, 0.26, 0.42, dry, 0.006, 0.2);
      } else if (name === 'tick') {
        tone('square', 880, 880, now, 0.07, 0.09);
      }
    },
  };
}
