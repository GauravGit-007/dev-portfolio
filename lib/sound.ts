import { FALL } from './black-hole';
import type { StyleId } from './styles';

/**
 * The multiverse sounds, made with Web Audio. There are no audio files.
 * Browsers stay silent until the visitor's first click, tap or key press on the site.
 */
let ctx: AudioContext | null = null;
let out: AudioNode;
let space: AudioNode;
let noise: AudioBuffer;
let rumble: { gain: GainNode; tone: BiquadFilterNode } | null = null;
let sleep: ReturnType<typeof setTimeout>;

export const soundOn = () => {
  try { return localStorage.getItem('sound') !== 'off'; } catch { return true; }
};
export const setSound = (on: boolean) => {
  try { localStorage.setItem('sound', on ? 'on' : 'off'); } catch { /* private window: lasts for this page */ }
  if (!on) near(0);
};

/** Starts the audio engine. Null where the browser has none, and then everything stays silent. */
function wake() {
  if (typeof AudioContext === 'undefined') return null;
  if (!ctx) {
    ctx = new AudioContext();
    const limit = ctx.createDynamicsCompressor();
    const master = ctx.createGain();
    master.gain.value = 0.7;
    limit.connect(master).connect(ctx.destination);
    out = limit;

    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // A big empty room for the sounds to ring in
    const room = ctx.createBuffer(2, ctx.sampleRate * 1.6, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const side = room.getChannelData(c);
      for (let i = 0; i < side.length; i++) side[i] = (Math.random() * 2 - 1) * (1 - i / side.length) ** 3;
    }
    const echo = ctx.createConvolver();
    echo.buffer = room;
    const wet = ctx.createGain();
    wet.gain.value = 0.35;
    echo.connect(wet).connect(limit);
    space = echo;
  }
  clearTimeout(sleep);
  if (ctx.state !== 'running') void ctx.resume();
  return ctx;
}

/** Shakes the phone in the hand, on phones that allow it. iPhones don't. */
export function buzz(pattern: number[]) {
  if (!soundOn() || !matchMedia('(pointer: coarse) and (prefers-reduced-motion: no-preference)').matches) return;
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(pattern);
}

/** Call on the first click or key press, so that later hovering can be heard. */
export const unlock = () => { if (soundOn()) wake(); };

/** The heavy hum of something close by. `amount` runs from 0 (far away) to 1 (touching it). */
export function near(amount: number) {
  if (!amount && !rumble) return;
  if (amount && !soundOn()) return;
  const c = wake();
  if (!c) return;
  if (!rumble) {
    const gain = c.createGain();
    gain.gain.value = 0;
    const tone = c.createBiquadFilter();
    tone.type = 'lowpass';
    tone.Q.value = 4;
    // Notes a hair apart beat against each other, which is what makes it throb
    for (const [type, hz, level] of [['sawtooth', 55, 0.3], ['sawtooth', 56.3, 0.3], ['sine', 41, 0.5], ['triangle', 110.7, 0.22]] as const) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.value = hz; g.gain.value = level;
      o.connect(g).connect(tone); o.start();
    }
    const air = c.createBufferSource(), airLevel = c.createGain();
    air.buffer = noise; air.loop = true; airLevel.gain.value = 0.25;
    air.connect(airLevel).connect(tone); air.start();
    tone.connect(gain).connect(out);
    rumble = { gain, tone };
  }
  rumble.gain.gain.setTargetAtTime(amount ** 1.6 * 0.75, c.currentTime, amount ? 0.09 : 0.22);
  rumble.tone.frequency.setTargetAtTime(110 + amount * 330, c.currentTime, 0.12);
  // Rest the audio engine once it has faded out
  if (!amount) sleep = setTimeout(() => void ctx?.suspend(), 3500);
}

type Note = { type?: OscillatorType; from: number; to?: number; at?: number; length: number; level: number; echo?: boolean };

let later = 0; // moves every note back, for sounds that arrive at the end of the fall

function play({ type = 'sine', from, to = from, at = 0, length, level, echo }: Note) {
  const c = ctx!, start = c.currentTime + at + later;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, start);
  o.frequency.exponentialRampToValueAtTime(to, start + length);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(level, start + Math.min(0.02, length / 4));
  g.gain.exponentialRampToValueAtTime(0.0001, start + length);
  o.connect(g).connect(out);
  if (echo) g.connect(space);
  o.start(start); o.stop(start + length + 0.02);
}

/** A door opening: played when the panel of designs opens. */
export function open() {
  if (!soundOn()) return;
  buzz([35]);
  if (!wake()) return;
  play({ from: 150, to: 46, length: 0.5, level: 0.8, echo: true });
  play({ type: 'triangle', from: 92, to: 184, length: 0.45, level: 0.25, echo: true });
}

const arrivals: Record<StyleId, () => void> = {
  // Two warm notes settling into a chord: you're back
  home: () => [[196, 0], [247, 0.12], [294, 0.24], [392, 0.5]].forEach(([hz, at]) => {
    play({ from: hz, at, length: 1.3, level: 0.3, echo: true });
    play({ type: 'triangle', from: hz, at, length: 0.8, level: 0.1, echo: true });
  }),
  // A run of game console blips
  console: () => [262, 330, 392, 523, 659, 784, 1047].forEach((hz, i) => play({ type: 'square', from: hz, at: 0.3 + i * 0.075, length: i === 6 ? 0.4 : 0.09, level: 0.13, echo: true })),
  // An engine pulling away through the gears, then two beeps of the horn
  road: () => {
    [[62, 150, 0, 0.42], [88, 190, 0.4, 0.4], [112, 250, 0.78, 0.45]].forEach(([from, to, at, length]) => {
      play({ type: 'sawtooth', from, to, at, length, level: 0.3 });
      play({ type: 'square', from: from * 1.01, to: to * 1.01, at, length, level: 0.12 });
    });
    for (const at of [0.62, 0.84]) for (const hz of [415, 523]) play({ type: 'triangle', from: hz, at, length: 0.15, level: 0.3, echo: true });
  },
  // A computer starting up: one chord, opening note by note
  desktop: () => [196, 294, 392, 494, 740].forEach((hz, i) => {
    play({ from: hz, at: 0.25 + i * 0.11, length: 1, level: 0.24, echo: true });
    play({ type: 'triangle', from: hz * 2, at: 0.25 + i * 0.11, length: 0.45, level: 0.07, echo: true });
  }),
  // A ball bouncing, faster and higher each time
  motion: () => [0.1, 0.42, 0.67, 0.86, 1].forEach((at, i) => play({ from: 130 * 1.26 ** i, to: 330 * 1.26 ** i, at, length: 0.2, level: 0.5, echo: true })),
};

/** Falling through the hole into another design. Lasts about as long as the wormhole on screen. */
export function enter(to: StyleId) {
  if (!soundOn()) return;
  buzz([15, 130, 20, 110, 25, 95, 30, 80, 38, 65, 46, 50, 56, 38, 70, 26, 90, 15, 420]);
  const c = wake();
  if (!c) return;
  const start = c.currentTime;
  near(0);
  const rush = c.createBufferSource(), band = c.createBiquadFilter(), g = c.createGain();
  rush.buffer = noise;
  band.type = 'bandpass';
  band.Q.value = 1.4;
  band.frequency.setValueAtTime(110, start);
  band.frequency.exponentialRampToValueAtTime(700, start + 1.45);
  band.frequency.exponentialRampToValueAtTime(3400, start + 2.2);
  band.frequency.exponentialRampToValueAtTime(400, start + FALL);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(0.5, start + 1.3);
  g.gain.exponentialRampToValueAtTime(0.95, start + 2.1);
  g.gain.exponentialRampToValueAtTime(0.0001, start + FALL);
  rush.connect(band).connect(g).connect(out);
  g.connect(space);
  rush.start(start); rush.stop(start + FALL + 0.05);
  play({ from: 170, to: 30, length: 1.6, level: 0.85 }); // the drop
  play({ type: 'triangle', from: 85, to: 24, length: 1.6, level: 0.4 });
  play({ from: 120, to: 28, at: 1.5, length: 0.7, level: 1, echo: true }); // crossing the edge
  later = 1.45;
  arrivals[to]();
  later = 0;
}
