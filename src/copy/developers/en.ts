import type { DevelopersContent } from '../types';
import { LINKS, SITE } from '../../config';

/*
  The engine, for people who want to build on it rather than type with it.

  Every fact here is checkable against obadh_engine 1.0.0: the README, the
  CHANGELOG, models.lock and web/packages/obadh/README.md. The code samples were
  run as printed, the Rust against the published crate and the JavaScript
  against the published npm package with the pinned model files, and the Bangla
  in their comments is what came back.

  The released apps do not run this engine yet (see SITE.versions in
  src/config.ts), so nothing here says a keyboard uses obadh-lm.
*/
const repo = LINKS.github.engine;
const file = (path: string) => `${repo}/blob/main/${path}`;

export const developers: DevelopersContent = {
  meta: {
    title: 'Obadh for developers: the Bangla typing engine as a library',
    description:
      'obadh_engine 1.0 types Bangla from Roman keys and ranks corrections and next words. An npm package, a Rust crate and a C library, MIT licensed.',
    ogTitle: 'Build on Obadh',
    ogDescription:
      'The Obadh engine as an npm package, a Rust crate and a C library. Typing rules, corrections and next words, MIT licensed.',
    ogImage: 'developers.png',
    ogImageAlt:
      'Obadh for developers, with the Roman string sobar upore manuSh above the Bangla it composes, সবার উপরে মানুষ',
  },

  eyebrow: 'Developers',
  heading: 'Obadh’s engine, as a library',
  standfirst:
    'Version 1.0 types Bangla from Roman keys by rule, then ranks corrections and next words with a language model, obadh-lm. It is an npm package, a Rust crate and a C library, and all three give the same answers.',

  ways: [
    {
      name: 'Try it',
      line: 'A Bangla editor on the engine, in your browser. Nothing to install.',
      code: 'obadh.im',
      href: '#playground',
    },
    {
      name: 'A website',
      line: 'Bangla typing in any text field, with a suggestion bar.',
      code: 'npm install obadh-engine',
      href: '#web',
    },
    {
      name: 'A Rust program',
      line: 'The typing rules and the model features, as a crate.',
      code: 'cargo add obadh_engine',
      href: '#rust',
    },
    {
      name: 'A native app',
      line: 'A C library, which is how the keyboards link the engine.',
      code: 'include/obadh.h',
      href: '#native',
    },
  ],

  sections: [
    {
      id: 'playground',
      heading: 'Try it in a browser',
      lede: `<a href="${LINKS.playground}">obadh.im</a> is a plain-text Bangla editor built on the npm package, used the way any website would use it.`,
      body: [
        'Type in Roman letters. The bar offers corrections for the word being typed, and next words after it. Ctrl+I opens the inspector, which shows everything the engine answered for the word under the caret.',
        'The model files download on the first visit and are cached. The text and the learned words are kept in your browser and sent nowhere.',
      ],
      actions: [
        { label: 'Open obadh.im', href: LINKS.playground },
        { label: 'The playground’s source', href: `${repo}/tree/main/web/apps/playground` },
      ],
    },

    {
      id: 'web',
      heading: 'On the web',
      lede: 'The <code>obadh-engine</code> package is the engine compiled to WebAssembly. It runs in a worker, downloads and verifies the model files, and keeps what it learns in IndexedDB.',
      facts: [
        { term: 'Package', value: `obadh-engine ${SITE.versions.engine}` },
        { term: 'License', value: 'MIT' },
        { term: 'Size', value: '810 KB of WebAssembly, 274 KB with Brotli' },
        { term: 'Browsers', value: 'Current Chrome, Edge, Firefox and Safari' },
      ],
      blocks: [
        { label: 'Install', lang: 'sh', code: 'npm install obadh-engine' },
        {
          label: 'The Bangla for Roman keys',
          lang: 'ts',
          code: `import { start } from 'obadh-engine';

const obadh = await start();   // resolves when the typing rules work

obadh.preview('ami');          // আমি, at once, for the word being typed
obadh.transliterate('aji e probhate robir kor');
// আজি এ প্রভাতে রবির কর`,
        },
        {
          label: 'Corrections and next words',
          lang: 'ts',
          code: `await obadh.ready(2);              // obadh-lm and the ranker are loaded

const session = obadh.session();   // one per text field

const ranked = await session.rank({ committed: 'আমি ', keys: 'valo' });
ranked.items[0].text;              // ভালো, the best candidate
ranked.items.find((item) => item.literal).text;
// ভাল, the keys as the rules write them

const next = await session.suggest({ committed: 'আমি ভালো ' });
next.words[0].text;                // আছি`,
        },
        {
          label: 'Typing in a text field',
          lang: 'ts',
          code: `import { attach, defineObadhBar } from 'obadh-engine/input';

defineObadhBar();                  // registers the <obadh-bar> element

const field = attach(document.querySelector('textarea'), obadh, {
  bar: document.querySelector('obadh-bar'),
});
field.addEventListener('commit', (event) => console.log(event.detail.word));`,
        },
      ],
      table: {
        caption: 'What loads, and what works once it has',
        head: ['Tier', 'Download', 'What works'],
        rows: [
          ['0', 'The WebAssembly, 810 KB', 'The typing rules: <code>preview</code> and <code>transliterate</code>'],
          [
            '1',
            'The lexicon, the loanwords and the casual-spelling model, 12.6 MB',
            'Corrections, in the order the generator finds them',
          ],
          ['2', 'obadh-lm and the ranker, 31.2 MB', 'The learned order, next words and word scores'],
        ],
      },
      body: [
        `<code>start()</code> resolves at tier 0, and the model files load after it, one tier at a time. They come from Hugging Face, and each is checked against its SHA-256 before the engine reads it. To serve them yourself, host the same files and pass <code>models: { baseUrl }</code>.`,
        'With <code>models: false</code> nothing is downloaded but the WebAssembly, and the typing rules still work. The box on the <a href="/guide/#try">writing guide</a> runs that way.',
        'With <code>attach()</code>, each Roman key shows the Bangla of the open word at once, and space, Return or punctuation commits it. Nothing is replaced on its own unless you pass <code>autoReplace: true</code>.',
      ],
      actions: [
        { label: 'The package on npm', href: LINKS.npm },
        { label: 'The full reference', href: file('web/packages/obadh/README.md') },
      ],
    },

    {
      id: 'rust',
      heading: 'In Rust',
      lede: 'The <code>obadh_engine</code> crate is the engine itself. The default feature set is empty, so a dependant pays for no command-line, browser or C code.',
      facts: [
        { term: 'Crate', value: `obadh_engine ${SITE.versions.engine}` },
        { term: 'License', value: 'MIT' },
        { term: 'Rust', value: '1.82 or later' },
        { term: 'Data', value: 'No word list in the typing rules' },
      ],
      blocks: [
        {
          label: 'Cargo.toml',
          lang: 'toml',
          code: `[dependencies]\nobadh_engine = "${SITE.versions.engine}"`,
        },
        {
          label: 'Transliterating',
          lang: 'rust',
          code: `use obadh_engine::ObadhEngine;

let engine = ObadhEngine::new();
let bangla = engine.transliterate("aji e probhate robir kor");

assert_eq!(bangla, "আজি এ প্রভাতে রবির কর");`,
        },
      ],
      table: {
        caption: 'Optional features',
        head: ['Feature', 'What it adds'],
        rows: [
          ['<code>cli</code>', 'The command-line tools, the <code>obadh</code> binary among them'],
          ['<code>wasm</code>', 'The web build, which the npm package wraps'],
          ['<code>cabi</code>', 'The C ABI, for native apps'],
        ],
      },
      body: [
        '<code>transliterate</code> is strict: if the text holds a character no rule accepts, it comes back unchanged. <code>transliterate_lenient</code> drops such characters first.',
        'Candidates, ranking, next words and the personal store are plain Rust functions in <code>obadh_engine::api</code>. The C ABI and the web build are transports over the same functions. The crate carries no model files; they are <a href="#models">fetched separately</a>.',
      ],
      actions: [
        { label: 'Documentation on docs.rs', href: LINKS.docsRs },
        { label: 'crates.io', href: LINKS.crate },
      ],
    },

    {
      id: 'native',
      heading: 'From native code',
      lede: `The <code>cabi</code> feature builds the engine as a C library. The header is <a href="${file('include/obadh.h')}"><code>include/obadh.h</code></a>, and the ABI is version 4.`,
      blocks: [
        { label: 'Build the library', lang: 'sh', code: 'cargo build --release --features cabi' },
      ],
      table: {
        caption: 'Three handles carry the state',
        head: ['Handle', 'Opened with', 'What it holds'],
        rows: [
          [
            'Model',
            '<code>obadh_model_open</code>',
            'Every model file, opened together from one directory and never changed afterwards. Threads may share it.',
          ],
          [
            'Personal',
            '<code>obadh_personal_new</code>',
            'What the engine has learned from the user, as bytes the app stores.',
          ],
          [
            'Session',
            '<code>obadh_session_new</code>',
            'The text before the cursor and its cache, for one thread at a time. It ranks, suggests and scores.',
          ],
        ],
      },
      body: [
        'Strings are UTF-8 with explicit lengths. Every call that can fail reports a status, and a panic never unwinds into the caller.',
        'Version 4 is not compatible with version 3, the ABI of the 0.x engine. The apps released today still link 0.x: iPhone and iPad 1.1 use engine 0.12.0, and Mac 1.2 uses 0.11.0.',
      ],
      actions: [
        { label: 'The header', href: file('include/obadh.h') },
        { label: 'Every call, in the design document', href: file('docs/design/engine-1.0.md') },
      ],
    },

    {
      id: 'engine',
      heading: 'What the engine answers',
      lede: 'The engine ranks. It never replaces text: whether a candidate is applied, and when, is the app’s decision.',
      table: {
        caption: 'The layers, from the keys up',
        head: ['Layer', 'What it does'],
        rows: [
          [
            'The typing rules',
            'Roman keys become Bangla because a rule says so. No word list and no model is on this path, so the same keys give the same Bangla on every platform. The <a href="/guide/">writing guide</a> is the whole scheme.',
          ],
          [
            'Candidates',
            'Real words for the word being typed, from a lexicon of 845,461 Bangla words and a list of English loanwords. Each carries its source: an edit, a vowel length, a loanword, or a casual spelling such as <code>valo</code> for <span lang="bn">ভালো</span>.',
          ],
          [
            'Ranking',
            'A learned ranker orders the candidates with the sentence as context, using obadh-lm, and gives each a probability. On the frozen test split it puts the intended word in the bar’s first two slots for 89.27% of chat words and 92.60% of Wikipedia words.',
          ],
          [
            'Next words',
            'obadh-lm’s top words for the text before the cursor, merged with what the user has typed before. A safety list holds the words that are never offered.',
          ],
          [
            'Personal learning',
            'What the user commits, taps, keeps and undoes. The store is bounded, stays with the app as bytes, and every learned event can be unlearned.',
          ],
          [
            'Emoji',
            'Typed smileys such as <code>:)</code>, and emoji for 3,075 Bangla words and phrases.',
          ],
        ],
      },
      actions: [
        { label: 'The design of engine 1.0', href: file('docs/design/engine-1.0.md') },
        { label: 'Changelog', href: file('CHANGELOG.md') },
      ],
    },

    {
      id: 'models',
      heading: 'The model files',
      lede: 'Six files, opened as one set. Only the lexicon is required: when another file is missing, the features that need it are off and the rest work.',
      table: {
        caption: 'The set that engine 1.0.0 pins',
        head: ['File', 'Size', 'What it is'],
        rows: [
          ['<code>bn.fst</code>', '8.8 MB', 'The Bangla lexicon, with word frequencies'],
          ['<code>en_bn_loanwords.fst</code>', '93 KB', 'English loanwords in their Bangla spelling'],
          ['<code>translit.bin</code>', '3.6 MB', 'The learned model of casual Roman spelling'],
          ['<code>obadh-lm.obnlm</code>', '31.1 MB', 'obadh-lm, the word language model'],
          ['<code>ranker.obrank</code>', '94 KB', 'The learned ranker'],
          ['<code>bn_emoji.bin</code>', '103 KB', 'Emoji for Bangla words and phrases'],
        ],
      },
      body: [
        `The files are on Hugging Face, in <a href="${LINKS.models.engine}">unmukto/obadh_engine</a> and <a href="${LINKS.models.lm}">unmukto/obadh-lm</a>, both MIT licensed. The engine’s <a href="${file('models.lock')}"><code>models.lock</code></a> pins each one by commit and SHA-256.`,
        'In a checkout of the engine, <code>make models</code> fetches the set and checks every sum. The npm package downloads the same files and checks the same sums.',
      ],
      actions: [
        { label: 'unmukto/obadh_engine on Hugging Face', href: LINKS.models.engine },
        { label: 'unmukto/obadh-lm on Hugging Face', href: LINKS.models.lm },
      ],
    },
  ],

  repos: {
    heading: 'The repositories',
    rows: [
      {
        repo: 'engine',
        name: 'obadh_engine',
        body: 'The Rust engine, the C ABI, the command-line tools, the npm package and the playground.',
      },
      {
        repo: 'lm',
        name: 'obadh-lm',
        body: 'The code that trains obadh-lm and exports the file the engine reads.',
      },
      { repo: 'ios', name: 'obadh-ios', body: 'The iPhone and iPad keyboard, in Swift.' },
      { repo: 'macos', name: 'obadh-macos', body: 'The Mac input method, through InputMethodKit.' },
      { repo: 'android', name: 'obadh-android', body: 'The Android keyboard, in development.' },
      {
        repo: 'speech',
        name: 'obadh-speech',
        body: 'The voice typing model, with the scripts that build and verify it.',
      },
    ],
  },
};
