#!/usr/bin/env node
/**
 * Builds src/data/voice-sound.json: for each sentence the voice scene says,
 * the shape of that sentence spoken aloud, and when each word of it ends.
 *
 * The scene draws its waveform from these numbers, so what it shows is the
 * sound of the sentence written above it and not a pattern. Only numbers are
 * kept; the page ships no audio.
 *
 *   node scripts/voice-sound.mjs <folder>   build from a folder of recordings
 *   node scripts/voice-sound.mjs --check    every sentence has its sound
 *
 * The folder holds one recording of each sentence and a manifest.json listing
 * them, with the words' times as the speech service reported them:
 *
 *   [{ "text": "চা খাবি বিকেলে?", "file": "01.mp3",
 *      "words": [{ "text": "চা", "start": 0, "end": 0.24 }, …] }, …]
 *
 * The recordings are synthesized speech, one take a sentence. They are not in
 * this repository. A sentence with no recording is left out of the scene, and
 * --check, which `npm run verify` runs, says which.
 *
 * Needs ffmpeg on the path, to decode. Nothing else.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SAID = join(ROOT, 'src/data/feature-words.json');
const OUT = join(ROOT, 'src/data/voice-sound.json');

const RATE = 16000;
/** Points along a sentence. Each is one character in the output. */
const POINTS = 56;
/**
 * The five shapes are five parts of the voice, low to high: its pitch, the
 * two resonances that make a vowel, the brightness above them, and the hiss
 * of a consonant. They rise and fall at different moments, which is what
 * keeps the shapes from being one shape five times.
 */
const BANDS = [
  [90, 300],
  [300, 750],
  [750, 1600],
  [1600, 3200],
  [3200, 7200],
];
const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

const said = JSON.parse(readFileSync(SAID, 'utf8')).voice;

if (process.argv.includes('--check')) {
  const sound = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')).sound : {};
  const silent = said.filter((line) => !sound[line]);
  const wrong = said.filter((line) => sound[line] && sound[line].at.length !== line.split(' ').length);
  for (const line of silent) console.error(`No recording: ${line}`);
  for (const line of wrong) console.error(`Word times do not match the words: ${line}`);
  console.log(`${said.length} sentences, ${silent.length} without a recording, ${wrong.length} with the wrong word count`);
  process.exit(silent.length || wrong.length ? 1 : 0);
}

const folder = process.argv[2] && resolve(process.argv[2]);
if (!folder || !existsSync(join(folder, 'manifest.json'))) {
  console.error('Usage: node scripts/voice-sound.mjs <folder with manifest.json and the recordings>');
  process.exit(2);
}

/** A recording as mono samples at RATE. */
function decode(path) {
  const out = spawnSync('ffmpeg', ['-v', 'error', '-i', path, '-ac', '1', '-ar', String(RATE), '-f', 'f32le', '-'], {
    maxBuffer: 1 << 28,
  });
  if (out.status !== 0) throw new Error(`ffmpeg could not read ${path}: ${out.stderr}`);
  return new Float32Array(out.stdout.buffer, out.stdout.byteOffset, out.stdout.byteLength >> 2);
}

/** One second-order filter over `x`: everything above `hz`, or everything below it. */
function filter(x, hz, kind) {
  const w = (2 * Math.PI * hz) / RATE;
  const alpha = Math.sin(w) / Math.SQRT2;
  const cos = Math.cos(w);
  const a0 = 1 + alpha;
  const b1 = (kind === 'above' ? -(1 + cos) : 1 - cos) / a0;
  const b0 = Math.abs(b1) / 2;
  const [a1, a2] = [(-2 * cos) / a0, (1 - alpha) / a0];
  const y = new Float32Array(x.length);
  let [x1, x2, y1, y2] = [0, 0, 0, 0];
  for (let i = 0; i < x.length; i++) {
    const v = b0 * x[i] + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2;
    [x2, x1, y2, y1] = [x1, x[i], y1, v];
    y[i] = v;
  }
  return y;
}

/** How loud `x` is around each of POINTS moments, evenly spaced along it. */
function envelope(x) {
  const step = x.length / (POINTS - 1);
  const reach = Math.max(1, Math.round(step * 0.9));
  return Array.from({ length: POINTS }, (_, p) => {
    const mid = Math.round(p * step);
    let [sum, weight] = [0, 0];
    for (let i = Math.max(0, mid - reach); i < Math.min(x.length, mid + reach); i++) {
      const near = 0.5 + 0.5 * Math.cos((Math.PI * (i - mid)) / reach);
      sum += near * x[i] * x[i];
      weight += near;
    }
    return weight ? Math.sqrt(sum / weight) : 0;
  });
}

const manifest = JSON.parse(readFileSync(join(folder, 'manifest.json'), 'utf8'));
const heard = [];

for (const item of manifest) {
  if (!said.includes(item.text)) continue;
  const samples = decode(join(folder, item.file));
  const d = samples.length / RATE;
  if (item.words.length !== item.text.split(' ').length) {
    console.error(`Word times do not match the words, left out: ${item.text}`);
    continue;
  }
  heard.push({
    text: item.text,
    d: Number(d.toFixed(2)),
    // A word is written when it has been said, which is never after the end.
    at: item.words.map((word) => Number(Math.min(word.end, d).toFixed(2))),
    bands: BANDS.map(([low, high]) => envelope(filter(filter(filter(filter(samples, low, 'above'), low, 'above'), high, 'below'), high, 'below'))),
  });
}

/*
  Each part of the voice is scaled against itself across every sentence, so a
  quiet sentence stays quieter than a loud one and a hiss is not lost for being
  fainter than a vowel. Then the ear's curve, roughly: half as loud is drawn
  rather more than half as tall.
*/
const top = BANDS.map((_, b) => {
  const all = heard.flatMap((item) => item.bands[b]).sort((x, y) => x - y);
  return all[Math.floor(all.length * 0.985)] || 1;
});

const sound = {};
for (const item of said) {
  const found = heard.find((h) => h.text === item);
  if (!found) continue;
  sound[item] = {
    d: found.d,
    at: found.at,
    bands: found.bands.map((band, b) =>
      band.map((v) => DIGITS[Math.round(Math.min(1, v / top[b]) ** 0.7 * (DIGITS.length - 1))]).join(''),
    ),
  };
}

// A sentence a line, so a change to one reads as a change to one.
const rows = Object.entries(sound).map(([line, heardAs]) => `  ${JSON.stringify(line)}: ${JSON.stringify(heardAs)}`);
writeFileSync(
  OUT,
  `{\n "about": "Generated by scripts/voice-sound.mjs from recordings. Do not edit.",\n "sound": {\n${rows.join(',\n')}\n }\n}\n`,
);
const silent = said.filter((line) => !sound[line]);
for (const line of silent) console.error(`No recording: ${line}`);
console.log(`${Object.keys(sound).length} of ${said.length} sentences written to ${OUT}`);
