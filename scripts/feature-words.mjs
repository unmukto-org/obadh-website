#!/usr/bin/env node
/**
 * Builds src/data/feature-words.json, what the home page's drawn feature scenes
 * draw from: sentences to say, words to swipe, words the bar corrects and
 * words with emoji. (The GIF panel and the themes on that page are not drawn:
 * see scripts/feature-clip.sh and scripts/feature-shots.py.)
 *
 * No Bangla in the output is written by hand. Words and their spellings come
 * from romanization corpora, ranked by how common the word is; every Bangla
 * string is what the engine composes for those keys; the bar's candidates are
 * the autocorrect's; the emoji are the engine's reviewed map. Words on the
 * engine's suppression list never appear. The sentences the voice scene says
 * are the one hand-written source: everyday spoken lines, kept as Roman keys
 * in src/data/voice-lines.txt.
 *
 *   node scripts/feature-words.mjs           everything
 *   node scripts/feature-words.mjs --voice   the voice sentences alone
 *
 * Needs the sibling checkouts named below (--voice needs the engine only).
 * Run it again after any of them changes; the JSON it writes is committed.
 */
import { execFile } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEV = resolve(ROOT, '..');

const ENGINE = join(DEV, 'obadh_engine/target/release/obadh');
const CORRECT = join(DEV, 'obadh_engine/target/release/obadh-autocorrect');
const SUPPRESSED = join(DEV, 'obadh_engine/data/safety/suppression.tsv');
const LEXICON = join(DEV, 'obadh-ios/Resources/ObadhModels/autocorrect/bn.fst');
const EMOJI_MAP = join(DEV, 'obadh_engine/data/emoji/map.tsv');
const PAIRS = join(DEV, 'obadh-romanization-data/prepared');
const OUT = join(ROOT, 'src/data/feature-words.json');

const SAID = join(ROOT, 'src/data/voice-lines.txt');
const ONLY_VOICE = process.argv.includes('--voice');

for (const path of ONLY_VOICE ? [ENGINE] : [ENGINE, CORRECT, SUPPRESSED, LEXICON, EMOJI_MAP, PAIRS]) {
  if (!existsSync(path)) {
    console.error(`Missing ${path}`);
    process.exit(2);
  }
}

/*
  Words left out although nothing above rules them out: the corpora are mostly
  news, and a word can be common there and still wrong for a front page.
*/
const SKIP = new Set(['লাশ', 'আবুল', 'বিএনপি', 'ভারতে', 'মার্কিন', 'শিকার', 'হামলা', 'নিহত', 'মৃত্যু', 'বিজেপি', 'মুজিবুর', 'ইন্ডিয়ান', 'ইয়াবা', 'নেতারা', 'বন্দুক']);

const POOL = 48; // words kept for each scene
const CONSIDER = 1400; // most common words looked at

const lines = (path) => readFileSync(path, 'utf8').split('\n').filter((l) => l && !l.startsWith('#'));

const composed = new Map();
async function compose(text) {
  if (!composed.has(text)) composed.set(text, (await run(ENGINE, [text])).stdout.replace(/\n$/, ''));
  return composed.get(text);
}

/* ---- sentences, for the voice ------------------------------------------- */

const voice = [];
for (const roman of lines(SAID)) {
  const line = await compose(roman);
  // The engine hands a line back unchanged when it cannot compose it.
  if (/[A-Za-z]/.test(line)) throw new Error(`The engine did not compose "${roman}"`);
  if ([...line].length <= 24) voice.push(line);
  else console.warn(`left out, too long for the scene: ${line}`);
}

if (ONLY_VOICE) {
  const was = JSON.parse(readFileSync(OUT, 'utf8'));
  writeFileSync(OUT, JSON.stringify({ ...was, voice }, null, 1) + '\n');
  console.log(`voice ${voice.length}`);
  process.exit(0);
}

/* ---- sources ------------------------------------------------------------ */

const suppressed = new Set(lines(SUPPRESSED).map((l) => l.split('\t')[0]));
const frequency = new Map(lines(join(PAIRS, 'bn-lexicon.tsv')).map((l) => l.split('\t')).map(([w, n]) => [w, +n]));

/** Bangla word to the ways people spell it in Latin letters. */
const spellings = new Map();
for (const file of [
  'dakshina-lex.dev.tsv',
  'dakshina-lex.test.tsv',
  'avro-casual.test.tsv',
  'misspelled-common.test.tsv',
]) {
  for (const line of lines(join(PAIRS, file))) {
    const [, roman, bangla] = line.split('\t');
    if (!/^[a-z]{3,7}$/.test(roman) || !/^[ঀ-৿]+$/.test(bangla)) continue;
    if (suppressed.has(bangla) || SKIP.has(bangla)) continue;
    if (!spellings.has(bangla)) spellings.set(bangla, new Set());
    spellings.get(bangla).add(roman);
  }
}
const common = [...spellings.keys()]
  .filter((w) => (frequency.get(w) ?? 0) > 0 && [...w].length >= 2)
  .sort((a, b) => frequency.get(b) - frequency.get(a))
  .slice(0, CONSIDER);

/* The engine's reviewed word-to-emoji map, best first. */
const EMOJI = new Map(
  lines(EMOJI_MAP)
    .slice(1)
    .map((l) => l.split('\t'))
    .map(([key, list]) => [key, list.split(' ')]),
);

/* ---- the engine --------------------------------------------------------- */

/** What is on the line after each key. */
const steps = (roman) => Promise.all([...roman].map((_, i) => compose(roman.slice(0, i + 1))));

async function candidates(word) {
  const { stdout } = await run(CORRECT, [
    'suggest-fst', '--lexicon', LEXICON, '--input', word, '--response-candidates', '4',
  ]);
  return (JSON.parse(stdout).candidates ?? []).map((c) => c.text).filter((t) => !suppressed.has(t));
}

async function each(items, limit, fn) {
  const queue = [...items.entries()];
  await Promise.all(
    Array.from({ length: limit }, async () => {
      for (let next = queue.shift(); next; next = queue.shift()) await fn(next[1], next[0]);
    }),
  );
}

/* ---- words -------------------------------------------------------------- */

const swipe = [];
const emoji = [];
const spell = [];
const exact = new Map(); // word to a spelling the engine composes into it
const missed = []; // [word, spelling, what it composed]

/*
  A believable slip: the same word but for one letter (one swapped, or one left
  out), and nothing a hand would not write, such as a full vowel mid-word.
*/
function slip(typed, word) {
  const [a, b] = [[...typed], [...word]];
  if (a.length < 3 || /.[\u0985-\u0994]/u.test(typed)) return false;
  if (a.length === b.length) return a.filter((ch, i) => ch !== b[i]).length === 1;
  if (a.length + 1 !== b.length) return false;
  const at = b.findIndex((ch, i) => ch !== a[i]);
  return b.slice(at + 1).join('') === a.slice(at).join('');
}

await each(common, 12, async (word) => {
  for (const roman of spellings.get(word)) {
    const out = await compose(roman);
    if (out === word) {
      if (!exact.has(word) || roman.length < exact.get(word).length) exact.set(word, roman);
    } else if (slip(out, word) && !suppressed.has(out)) missed.push([word, roman, out]);
  }
});

for (const word of common) {
  const roman = exact.get(word);
  if (!roman) continue;
  // A swipe is one line through distinct neighbours: no letter twice running.
  if (swipe.length < POOL && roman.length >= 4 && roman.length <= 6 && !/(.)\1/.test(roman)) {
    swipe.push({ keys: roman, word });
  }
}

/* Emoji words are fewer, so every word with a spelling is looked at, not only the commonest. */
const withEmoji = [...spellings.keys()]
  .filter((w) => EMOJI.has(w) && frequency.has(w))
  .sort((a, b) => frequency.get(b) - frequency.get(a))
  .slice(0, 400);
await each(withEmoji, 8, async (word) => {
  let roman;
  for (const r of spellings.get(word)) if ((await compose(r)) === word && (!roman || r.length < roman.length)) roman = r;
  if (!roman) return;
  const other = (await candidates(word)).find((c) => c !== word);
  if (other && SKIP.has(other)) return;
  emoji.push({ keys: roman, steps: await steps(roman), word, other: other ?? '', emoji: EMOJI.get(word).slice(0, 3) });
});
emoji.sort((a, b) => frequency.get(b.word) - frequency.get(a.word));
emoji.length = Math.min(emoji.length, POOL);

/*
  A correction: a spelling that composes into something that is not a word
  anybody writes, for which the bar's first offer is the word that was meant.
*/
const seen = new Set();
missed.sort((a, b) => frequency.get(b[0]) - frequency.get(a[0]));
await each(missed.slice(0, 700), 8, async ([word, roman, typed]) => {
  if ((frequency.get(typed) ?? 0) * 50 > frequency.get(word)) return;
  const offers = (await candidates(typed)).filter((c) => c !== typed);
  if (offers[0] !== word || seen.has(word) || SKIP.has(offers[1])) return;
  seen.add(word);
  spell.push({ keys: roman, steps: await steps(roman), typed, word, other: offers[1] ?? '' });
});
spell.sort((a, b) => frequency.get(b.word) - frequency.get(a.word));
spell.length = Math.min(spell.length, POOL);

writeFileSync(
  OUT,
  JSON.stringify({ about: 'Generated by scripts/feature-words.mjs. Do not edit.', voice, swipe, spell, emoji }, null, 1) + '\n',
);
console.log(`voice ${voice.length}, swipe ${swipe.length}, spell ${spell.length}, emoji ${emoji.length}`);
