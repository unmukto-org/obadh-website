import type { DevelopersContent } from '../types';
import { LINKS, SITE } from '../../config';

/*
  যাঁরা অবাধ দিয়ে লিখবেন না, বানাবেন, তাঁদের জন্য।

  এখানকার প্রতিটি তথ্য obadh_engine 1.0.0 থেকে নেওয়া, আর কোডের উদাহরণগুলো
  যেমন ছাপা আছে তেমনই চালিয়ে দেখা। ইংরেজি পাতার (en.ts) সঙ্গে গঠন হুবহু এক।
  প্রকাশিত অ্যাপগুলো এখনো এই ইঞ্জিনে চলে না, তাই কোনো কিবোর্ড obadh-lm
  ব্যবহার করে, এমন কথা এখানে নেই।
*/
const repo = LINKS.github.engine;
const file = (path: string) => `${repo}/blob/main/${path}`;
/** A Latin name inside a Bangla sentence (GLOSSARY.bn.md, section 3). */
const en = (text: string) => `<span class="latin" lang="en">${text}</span>`;
/** A bare figure: read as a number in the page's own language. */
const num = (text: string) => `<span class="latin">${text}</span>`;

export const developers: DevelopersContent = {
  meta: {
    title: 'ডেভেলপারদের জন্য অবাধ: লাইব্রেরি হিসেবে বাংলা লেখার ইঞ্জিন',
    description:
      'obadh_engine 1.0 ইংরেজি বর্ণ থেকে বাংলা লেখে, আর সংশোধন ও পরের শব্দ সাজিয়ে দেয়। একটি এনপিএম প্যাকেজ, একটি রাস্ট ক্রেট আর একটি সি লাইব্রেরি, এমআইটি লাইসেন্সে।',
    ogTitle: 'অবাধের উপরে বানান',
    ogDescription:
      'অবাধের ইঞ্জিন, এনপিএম প্যাকেজ, রাস্ট ক্রেট আর সি লাইব্রেরি হিসেবে। লেখার নিয়ম, সংশোধন আর পরের শব্দ, এমআইটি লাইসেন্সে।',
    ogImage: 'developers.png',
    ogImageAlt: 'ডেভেলপারদের জন্য অবাধ, sobar upore manuSh লেখাটির নিচে তার বাংলা, সবার উপরে মানুষ',
  },

  eyebrow: 'ডেভেলপার',
  heading: 'লাইব্রেরি হিসেবে অবাধের ইঞ্জিন',
  standfirst: `সংস্করণ ${num('1.0')} ইংরেজি বর্ণ থেকে নিয়ম মেনে বাংলা লেখে, তারপর ${en('obadh-lm')} নামের একটি ভাষা-মডেল দিয়ে সংশোধন আর পরের শব্দ সাজায়। এটি একটি এনপিএম প্যাকেজ, একটি রাস্ট ক্রেট আর একটি সি লাইব্রেরি, আর তিনটিই একই উত্তর দেয়।`,

  ways: [
    {
      name: 'চালিয়ে দেখুন',
      line: 'ইঞ্জিনের উপরে বানানো একটি বাংলা এডিটর, আপনার ব্রাউজারেই। কিছু ইনস্টল করতে হয় না।',
      code: 'obadh.im',
      href: '#playground',
    },
    {
      name: 'ওয়েবসাইট',
      line: 'যেকোনো টেক্সট ফিল্ডে বাংলা লেখা, সঙ্গে পরামর্শের সারি।',
      code: 'npm install obadh-engine',
      href: '#web',
    },
    {
      name: 'রাস্ট প্রোগ্রাম',
      line: 'লেখার নিয়ম আর মডেলের সব ফিচার, একটি ক্রেটে।',
      code: 'cargo add obadh_engine',
      href: '#rust',
    },
    {
      name: 'নেটিভ অ্যাপ',
      line: 'একটি সি লাইব্রেরি; কিবোর্ডগুলো ইঞ্জিনকে এভাবেই জোড়ে।',
      code: 'include/obadh.h',
      href: '#native',
    },
  ],

  sections: [
    {
      id: 'playground',
      heading: 'ব্রাউজারে চালিয়ে দেখুন',
      lede: `<a href="${LINKS.playground}">${en('obadh.im')}</a> একটি সাদামাটা বাংলা টেক্সট এডিটর। এটি এনপিএম প্যাকেজটির উপরেই বানানো, যেকোনো ওয়েবসাইট যেভাবে ব্যবহার করবে ঠিক সেভাবে।`,
      body: [
        `ইংরেজি বর্ণে লিখুন। যে শব্দটি লিখছেন তার সংশোধন দেখা যায় পরামর্শের সারিতে, আর শব্দ শেষ হলে পরের শব্দের পরামর্শ। ${en('Ctrl+I')} চাপলে ইন্সপেক্টর খোলে; কার্সরের নিচের শব্দটির জন্য ইঞ্জিন যা যা উত্তর দিয়েছে, সবই সেখানে দেখা যায়।`,
        'মডেলের ফাইলগুলো প্রথমবার নামে, তারপর ক্যাশে থেকে যায়। আপনার লেখা আর শেখা শব্দ আপনার ব্রাউজারেই থাকে, কোথাও পাঠানো হয় না।',
      ],
      actions: [
        { label: 'obadh.im খুলুন', href: LINKS.playground },
        { label: 'খেলাঘরের সোর্স কোড', href: `${repo}/tree/main/web/apps/playground` },
      ],
    },

    {
      id: 'web',
      heading: 'ওয়েবে',
      lede: `<code>obadh-engine</code> প্যাকেজটি ওয়েব-অ্যাসেম্বলিতে কম্পাইল করা সেই ইঞ্জিনই। এটি একটি ওয়ার্কারে চলে, মডেলের ফাইল নামিয়ে যাচাই করে নেয়, আর যা শেখে তা ${en('IndexedDB')}-তে রাখে।`,
      facts: [
        { term: 'প্যাকেজ', value: `obadh-engine ${SITE.versions.engine}` },
        { term: 'লাইসেন্স', value: 'এমআইটি' },
        { term: 'আকার', value: 'ওয়েব-অ্যাসেম্বলি 810 KB, ব্রটলিতে 274 KB' },
        { term: 'ব্রাউজার', value: 'হালনাগাদ ক্রোম, এজ, ফায়ারফক্স আর সাফারি' },
      ],
      blocks: [
        { label: 'ইনস্টল', lang: 'sh', code: 'npm install obadh-engine' },
        {
          label: 'ইংরেজি বর্ণ থেকে বাংলা',
          lang: 'ts',
          code: `import { start } from 'obadh-engine';

const obadh = await start();   // লেখার নিয়ম চালু হলেই ফেরে

obadh.preview('ami');          // আমি, সঙ্গে সঙ্গে, চলতি শব্দের জন্য
obadh.transliterate('aji e probhate robir kor');
// আজি এ প্রভাতে রবির কর`,
        },
        {
          label: 'সংশোধন আর পরের শব্দ',
          lang: 'ts',
          code: `await obadh.ready(2);              // obadh-lm আর ক্রম সাজানোর মডেল নেমেছে

const session = obadh.session();   // প্রতিটি টেক্সট ফিল্ডের জন্য একটি

const ranked = await session.rank({ committed: 'আমি ', keys: 'valo' });
ranked.items[0].text;              // ভালো, সেরা প্রার্থী শব্দ
ranked.items.find((item) => item.literal).text;
// ভাল, নিয়ম মেনে তৈরি বানান

const next = await session.suggest({ committed: 'আমি ভালো ' });
next.words[0].text;                // আছি`,
        },
        {
          label: 'টেক্সট ফিল্ডে লেখা',
          lang: 'ts',
          code: `import { attach, defineObadhBar } from 'obadh-engine/input';

defineObadhBar();                  // <obadh-bar> এলিমেন্টটি নিবন্ধন করে

const field = attach(document.querySelector('textarea'), obadh, {
  bar: document.querySelector('obadh-bar'),
});
field.addEventListener('commit', (event) => console.log(event.detail.word));`,
        },
      ],
      table: {
        caption: 'কী নামে, আর নামলে কী কাজ করে',
        head: ['ধাপ', 'যা নামে', 'যা কাজ করে'],
        rows: [
          [
            num('0'),
            `ওয়েব-অ্যাসেম্বলি, ${num('810 KB')}`,
            'লেখার নিয়ম: <code>preview</code> আর <code>transliterate</code>',
          ],
          [
            num('1'),
            `শব্দভাণ্ডার, ধার করা শব্দ আর চলতি বানানের মডেল, ${num('12.6 MB')}`,
            'সংশোধন, জেনারেটর যে ক্রমে খুঁজে পায় সেই ক্রমে',
          ],
          [
            num('2'),
            `${en('obadh-lm')} আর ক্রম সাজানোর মডেল, ${num('31.2 MB')}`,
            'শেখা ক্রম, পরের শব্দ আর শব্দের স্কোর',
          ],
        ],
      },
      body: [
        `<code>start()</code> ধাপ ${num('0')}-তেই ফেরে, তারপর মডেলের ফাইলগুলো এক ধাপ করে নামে। ফাইলগুলো আসে ${en('Hugging Face')} থেকে, আর ইঞ্জিন পড়ার আগে প্রতিটি তার ${en('SHA-256')} হ্যাশের সঙ্গে মিলিয়ে দেখা হয়। নিজে পরিবেশন করতে চাইলে একই ফাইলগুলো নিজের সার্ভারে রাখুন আর <code>models: { baseUrl }</code> দিন।`,
        '<code>models: false</code> দিলে ওয়েব-অ্যাসেম্বলি ছাড়া আর কিছু নামে না, তবু লেখার নিয়ম কাজ করে। <a href="/bn/guide/#try">লেখার নিয়মের পাতার</a> বাক্সটি এভাবেই চলে।',
        '<code>attach()</code> দিলে প্রতিটি কি-চাপে চলতি শব্দের বাংলা সঙ্গে সঙ্গে দেখা যায়, আর স্পেস, রিটার্ন বা যতিচিহ্নে শব্দটি বসে যায়। <code>autoReplace: true</code> না দিলে নিজে থেকে কিছুই বদলায় না।',
      ],
      actions: [
        { label: 'এনপিএমে প্যাকেজটি', href: LINKS.npm },
        { label: 'পূর্ণ রেফারেন্স', href: file('web/packages/obadh/README.md') },
      ],
    },

    {
      id: 'rust',
      heading: 'রাস্টে',
      lede: '<code>obadh_engine</code> ক্রেটটিই ইঞ্জিন। ডিফল্ট ফিচার সেট খালি, তাই কমান্ড লাইন, ব্রাউজার বা সি-র কোডের বোঝা টানতে হয় না।',
      facts: [
        { term: 'ক্রেট', value: `obadh_engine ${SITE.versions.engine}` },
        { term: 'লাইসেন্স', value: 'এমআইটি' },
        { term: 'রাস্ট', value: '1.82 বা তার পরের' },
        { term: 'ডেটা', value: 'লেখার নিয়মে কোনো শব্দতালিকা নেই' },
      ],
      blocks: [
        {
          label: 'Cargo.toml',
          lang: 'toml',
          code: `[dependencies]\nobadh_engine = "${SITE.versions.engine}"`,
        },
        {
          label: 'লিপ্যন্তর',
          lang: 'rust',
          code: `use obadh_engine::ObadhEngine;

let engine = ObadhEngine::new();
let bangla = engine.transliterate("aji e probhate robir kor");

assert_eq!(bangla, "আজি এ প্রভাতে রবির কর");`,
        },
      ],
      table: {
        caption: 'ঐচ্ছিক ফিচার',
        head: ['ফিচার', 'যা যোগ হয়'],
        rows: [
          ['<code>cli</code>', 'কমান্ড-লাইন টুল, <code>obadh</code> বাইনারিসহ'],
          ['<code>wasm</code>', 'ওয়েব বিল্ড, এনপিএম প্যাকেজটি যাকে মুড়ে দেয়'],
          ['<code>cabi</code>', 'নেটিভ অ্যাপের জন্য সি এবিআই'],
        ],
      },
      body: [
        '<code>transliterate</code> কড়া: লেখায় এমন একটি অক্ষর থাকলেই, যা কোনো নিয়ম নেয় না, লেখাটি অবিকল ফিরে আসে। <code>transliterate_lenient</code> আগে সেই অক্ষরগুলো বাদ দেয়।',
        'প্রার্থী শব্দ, ক্রম সাজানো, পরের শব্দ আর ব্যক্তিগত শেখা, সবই <code>obadh_engine::api</code>-এর সাধারণ রাস্ট ফাংশন। সি এবিআই আর ওয়েব বিল্ড সেই একই ফাংশনের বাহন মাত্র। ক্রেটে মডেলের কোনো ফাইল নেই; সেগুলো <a href="#models">আলাদা করে নামাতে হয়</a>।',
      ],
      actions: [
        { label: 'docs.rs-এ ডকুমেন্টেশন', href: LINKS.docsRs },
        { label: 'crates.io', href: LINKS.crate },
      ],
    },

    {
      id: 'native',
      heading: 'নেটিভ কোড থেকে',
      lede: `<code>cabi</code> ফিচার ইঞ্জিনকে একটি সি লাইব্রেরি হিসেবে বানায়। হেডার ফাইল <a href="${file('include/obadh.h')}"><code>include/obadh.h</code></a>, আর এবিআইয়ের সংস্করণ ${num('4')}।`,
      blocks: [
        { label: 'লাইব্রেরি বানানো', lang: 'sh', code: 'cargo build --release --features cabi' },
      ],
      table: {
        caption: 'তিনটি হ্যান্ডেলে সব অবস্থা থাকে',
        head: ['হ্যান্ডেল', 'যা দিয়ে খোলে', 'যা রাখে'],
        rows: [
          [
            en('Model'),
            '<code>obadh_model_open</code>',
            'মডেলের সব ফাইল; একটি ফোল্ডার থেকে একসঙ্গে খোলা হয়, তারপর আর বদলায় না। একাধিক থ্রেড একই হ্যান্ডেল ব্যবহার করতে পারে।',
          ],
          [
            en('Personal'),
            '<code>obadh_personal_new</code>',
            'ব্যবহারকারীর কাছ থেকে ইঞ্জিন যা শিখেছে; বাইট হিসেবে, যা অ্যাপ জমা রাখে।',
          ],
          [
            en('Session'),
            '<code>obadh_session_new</code>',
            'কার্সরের আগের লেখা আর তার ক্যাশ, একবারে একটি থ্রেডের জন্য। ক্রম সাজানো, পরামর্শ আর স্কোর এখান থেকেই আসে।',
          ],
        ],
      },
      body: [
        `সব স্ট্রিং ${en('UTF-8')}, দৈর্ঘ্য আলাদা করে দেওয়া। যে কল ব্যর্থ হতে পারে, সে একটি স্ট্যাটাস জানায়, আর কোনো প্যানিক কলারের ভেতরে গড়ায় না।`,
        `সংস্করণ ${num('4')} আর সংস্করণ ${num('3')} একসঙ্গে চলে না; ${num('3')} ছিল ${num('0.x')} ইঞ্জিনের এবিআই। আজ যে অ্যাপগুলো প্রকাশিত, সেগুলো এখনো ${num('0.x')}-ই জোড়ে: আইফোন ও আইপ্যাডের ${num('1.1')} চলে ইঞ্জিন ${num('0.12.0')}-তে, আর ম্যাকের ${num('1.2')} চলে ${num('0.11.0')}-তে।`,
      ],
      actions: [
        { label: 'হেডার ফাইল', href: file('include/obadh.h') },
        { label: 'নকশার দলিলে প্রতিটি কল', href: file('docs/design/engine-1.0.md') },
      ],
    },

    {
      id: 'engine',
      heading: 'ইঞ্জিন যা উত্তর দেয়',
      lede: 'ইঞ্জিন শুধু ক্রম সাজায়। লেখা সে নিজে কখনো বদলায় না: কোন প্রার্থী শব্দ বসবে, আর কখন, সে সিদ্ধান্ত অ্যাপের।',
      table: {
        caption: 'স্তরগুলো, কি-চাপ থেকে উপরের দিকে',
        head: ['স্তর', 'যা করে'],
        rows: [
          [
            'লেখার নিয়ম',
            'ইংরেজি বর্ণ বাংলা হয় নিয়মের জোরে। এই পথে কোনো শব্দতালিকা বা মডেল নেই, তাই একই কি-চাপে সব প্ল্যাটফর্মে একই বাংলা আসে। পুরো নিয়ম আছে <a href="/bn/guide/">লেখার নিয়মের পাতায়</a>।',
          ],
          [
            'প্রার্থী শব্দ',
            `যে শব্দটি লেখা হচ্ছে তার জন্য সত্যিকারের শব্দ, ${num('845,461')} বাংলা শব্দের শব্দভাণ্ডার আর ধার করা শব্দের একটি তালিকা থেকে। প্রতিটির সঙ্গে তার উৎস থাকে: একটি সম্পাদনা, স্বরের দৈর্ঘ্য, ধার করা শব্দ, কিংবা ভালো-র জন্য <code>valo</code>-র মতো চলতি বানান।`,
          ],
          [
            'ক্রম সাজানো',
            `একটি শেখা মডেল বাক্যের প্রসঙ্গ ধরে প্রার্থী শব্দগুলো সাজায়, ${en('obadh-lm')} কাজে লাগিয়ে, আর প্রতিটিকে একটি সম্ভাবনা দেয়। আলাদা করে রাখা পরীক্ষার অংশে, চ্যাটের শব্দের ${num('89.27%')} আর উইকিপিডিয়ার শব্দের ${num('92.60%')} ক্ষেত্রে উদ্দিষ্ট শব্দটি সারির প্রথম দুই ঘরে আসে।`,
          ],
          [
            'পরের শব্দ',
            `কার্সরের আগের লেখার জন্য ${en('obadh-lm')}-এর সেরা শব্দগুলো, ব্যবহারকারী আগে যা লিখেছেন তার সঙ্গে মিলিয়ে। যে শব্দগুলো কখনো দেখানো হয় না, সেগুলো একটি নিরাপত্তা-তালিকায় থাকে।`,
          ],
          [
            'ব্যক্তিগত শেখা',
            'ব্যবহারকারী যা বসান, বেছে নেন, রেখে দেন আর ফিরিয়ে নেন। এই ভান্ডারের সীমা বাঁধা, এটি বাইট হিসেবে অ্যাপের কাছেই থাকে, আর শেখা প্রতিটি ঘটনা ভুলিয়ে দেওয়া যায়।',
          ],
          [
            'ইমোজি',
            `<code>:)</code>-এর মতো লেখা স্মাইলি, আর ${num('3,075')}টি বাংলা শব্দ ও শব্দগুচ্ছের ইমোজি।`,
          ],
        ],
      },
      actions: [
        { label: 'ইঞ্জিন 1.0-এর নকশা', href: file('docs/design/engine-1.0.md') },
        { label: 'পরিবর্তনের তালিকা', href: file('CHANGELOG.md') },
      ],
    },

    {
      id: 'models',
      heading: 'মডেলের ফাইল',
      lede: 'ছয়টি ফাইল, একটি সেট হিসেবে খোলা হয়। শুধু শব্দভাণ্ডারটি আবশ্যক: অন্য কোনো ফাইল না থাকলে তার উপর নির্ভর করা ফিচারগুলো বন্ধ থাকে, বাকি সব চলে।',
      table: {
        caption: 'ইঞ্জিন 1.0.0 যে সেটটি বেঁধে দেয়',
        head: ['ফাইল', 'আকার', 'যা আছে'],
        rows: [
          ['<code>bn.fst</code>', num('8.8 MB'), 'বাংলা শব্দভাণ্ডার, শব্দের ব্যবহারের হারসহ'],
          ['<code>en_bn_loanwords.fst</code>', num('93 KB'), 'ধার করা ইংরেজি শব্দ, বাংলা বানানে'],
          ['<code>translit.bin</code>', num('3.6 MB'), 'চলতি বানানের শেখা মডেল'],
          ['<code>obadh-lm.obnlm</code>', num('31.1 MB'), `${en('obadh-lm')}, শব্দভিত্তিক ভাষা-মডেল`],
          ['<code>ranker.obrank</code>', num('94 KB'), 'ক্রম সাজানোর শেখা মডেল'],
          ['<code>bn_emoji.bin</code>', num('103 KB'), 'বাংলা শব্দ ও শব্দগুচ্ছের ইমোজি'],
        ],
      },
      body: [
        `ফাইলগুলো আছে ${en('Hugging Face')}-এ, <a href="${LINKS.models.engine}">${en('unmukto/obadh_engine')}</a> আর <a href="${LINKS.models.lm}">${en('unmukto/obadh-lm')}</a>-এ, দুটিই এমআইটি লাইসেন্সে। ইঞ্জিনের <a href="${file('models.lock')}"><code>models.lock</code></a> প্রতিটি ফাইলকে কমিট আর ${en('SHA-256')} হ্যাশ দিয়ে বেঁধে রাখে।`,
        'ইঞ্জিনের একটি চেকআউটে <code>make models</code> সেটটি নামিয়ে প্রতিটির হ্যাশ মিলিয়ে দেখে। এনপিএম প্যাকেজও একই ফাইল নামায়, একইভাবে মিলিয়ে দেখে।',
      ],
      actions: [
        { label: 'Hugging Face-এ unmukto/obadh_engine', href: LINKS.models.engine },
        { label: 'Hugging Face-এ unmukto/obadh-lm', href: LINKS.models.lm },
      ],
    },
  ],

  repos: {
    heading: 'রিপোজিটরিগুলো',
    rows: [
      {
        repo: 'engine',
        name: 'obadh_engine',
        body: 'রাস্ট ইঞ্জিন, সি এবিআই, কমান্ড-লাইন টুল, এনপিএম প্যাকেজ আর খেলাঘর।',
      },
      {
        repo: 'lm',
        name: 'obadh-lm',
        body: 'obadh-lm-কে প্রশিক্ষণ দেওয়ার কোড, আর ইঞ্জিন যে ফাইলটি পড়ে তা বানানোর কোড।',
      },
      { repo: 'ios', name: 'obadh-ios', body: 'সুইফটে লেখা আইফোন ও আইপ্যাডের কিবোর্ড।' },
      { repo: 'macos', name: 'obadh-macos', body: 'InputMethodKit দিয়ে বানানো ম্যাকের ইনপুট মেথড।' },
      { repo: 'android', name: 'obadh-android', body: 'অ্যান্ড্রয়েডের কিবোর্ড, তৈরি হচ্ছে।' },
      {
        repo: 'speech',
        name: 'obadh-speech',
        body: 'মুখে বলে লেখার মডেল, আর তা বানানো ও যাচাইয়ের স্ক্রিপ্ট।',
      },
    ],
  },
};
