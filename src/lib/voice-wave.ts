/**
 * The voice scene's waveform: five soft shapes laid over one another, each a
 * closed path that swells in the middle and tapers to nothing at both ends.
 *
 * Shared by the server, which draws one still frame into the markup, and the
 * page, which redraws it every frame while someone is "speaking". How tall
 * each shape stands at each moment is not made up: it is how loud one part of
 * the voice is at that moment in a recording of the sentence being written
 * (src/data/voice-sound.json, which scripts/voice-sound.mjs builds).
 */
export const WAVE = { w: 400, h: 100 };

/** A sentence spoken: how long it takes, when each word ends, and its five parts. */
export interface Sound {
  /** Seconds. */
  d: number;
  /** The second each word has been said by, in order. */
  at: number[];
  /** One string for each shape, low to high: its loudness, evenly spaced over `d`. */
  bands: string[];
}

const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

/** One part of the voice over the sentence, each moment from 0 (silence) to 1. */
export function loudness(band: string): number[] {
  return Array.from(band, (digit) => Math.max(0, DIGITS.indexOf(digit)) / (DIGITS.length - 1));
}

/** How loud it is `at` of the way through (0 to 1), between the two nearest moments. */
export function loudnessAt(levels: number[], at: number): number {
  const p = Math.min(1, Math.max(0, at)) * (levels.length - 1);
  const i = Math.floor(p);
  return levels[i] + ((levels[i + 1] ?? levels[i]) - levels[i]) * (p - i);
}

/** Wavelength, drift speed and phase for each of the shapes. */
export const WAVE_LAYERS = [
  { k: 9.5, speed: 2.1, phase: 0, reach: 1 },
  { k: 6.2, speed: -1.6, phase: 1.9, reach: 0.82 },
  { k: 13, speed: 2.9, phase: 4.1, reach: 0.64 },
  { k: 7.8, speed: -2.4, phase: 2.8, reach: 0.9 },
  { k: 11.2, speed: 1.3, phase: 5.3, reach: 0.72 },
];

const N = 44;

/**
 * One shape at time `t` (seconds), at `level` from 0 (silence) to 1 (speech).
 * Silence is a thin line, not nothing, so the panel never looks empty.
 */
export function wavePath(layer: (typeof WAVE_LAYERS)[number], t: number, level: number): string {
  const mid = WAVE.h / 2;
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= N; i++) {
    const x = i / N;
    const taper = Math.sin(Math.PI * x) ** 2;
    const swell = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(x * layer.k + t * layer.speed + layer.phase));
    const lean = 0.5 + 0.5 * Math.sin(x * layer.k * 0.43 - t * layer.speed * 0.7 + layer.phase * 2);
    const h = 1.2 + level * layer.reach * taper * swell * (mid - 6);
    const px = (x * WAVE.w).toFixed(1);
    top.push(`${px} ${(mid - h * (0.55 + 0.45 * lean)).toFixed(1)}`);
    bottom.push(`${px} ${(mid + h * (1 - 0.45 * lean)).toFixed(1)}`);
  }
  return `M${top.join('L')}L${bottom.reverse().join('L')}Z`;
}
