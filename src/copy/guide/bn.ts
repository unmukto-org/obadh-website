import type { GuideContent } from '../types';

/**
 * The Bangla side of the writing guide.
 *
 * The tables are engine output and are identical in both languages; only the
 * prose and the note column are written here. Internal links point at `/bn/`
 * paths, so this page ships only once `/bn/about/`, `/bn/download/` and
 * `/bn/contribute/` exist.
 *
 * Terminology and the Latin-wrapping rules are settled in src/copy/GLOSSARY.bn.md.
 * The single Roman letters in the note column below are bare on purpose: they
 * match the English notes they replace in src/data/scheme.ts.
 */
export const guide: GuideContent = {
  meta: {
    title: 'ইংরেজি বর্ণে বাংলা লেখার নিয়ম',
    description:
      'ইংরেজি বর্ণে যা যা লেখা যায়, আর তাতে যে বাংলা পাবেন: স্বরবর্ণ, ব্যঞ্জনবর্ণ, ঞ্জ ও ক্ষ-এর মতো যুক্তবর্ণ, রেফ, চন্দ্রবিন্দু, বাংলা সংখ্যা আর দাঁড়ি।',
    ogImage: 'guide.png',
    ogImageAlt: 'নিয়মের দুটি জোড়া, rrkSh লেখাটির নিচে র্ক্ষ, আর NGj লেখাটির নিচে ঞ্জ',
  },

  eyebrow: 'লেখার নিয়ম',
  heading: 'ইংরেজি বর্ণে বাংলা লিখবেন যেভাবে',

  /*
    The way in, for someone who came to look one thing up. This is a reference
    people type from, so the page opens with the filter, the index and the
    three rules the tables rest on, and gets out of the way. It does not sell
    phonetic typing to a reader who has typed this way since school, and it
    does not explain how the engine is put together, that is /bn/about/.
  */
  standfirst:
    'এখানকার প্রতিটি জোড়া ইঞ্জিন থেকেই তুলে আনা, তাই পাতাটি কিবোর্ড যা করে তা-ই লেখে। <a href="/bn/about/#how-it-is-built">কেন এভাবে বানানো হয়েছে</a> আছে পরিচিতির পাতায়।',

  /* No second opening: the heading names the page and the standfirst
     carries the one fact a reader needs before the tables. */
  intro: [],

  /*
    The three rules that account for most of what surprises people, shown as
    pairs rather than explained as prose. `keys` are looked up in
    src/data/scheme.ts, so the Bangla beside them is the same verified string
    the table below prints.
  */
  rules: [
    { heading: 'ছোট হাতের অক্ষর হ্রস্ব, বড় হাতের দীর্ঘ', keys: ['i', 'I'] },
    { heading: 'পাশাপাশি ব্যঞ্জন জুড়ে যায়', keys: ['kt', 'kk'] },
    { heading: 'আলাদা রাখে <code>o</code>', keys: ['kok', 'amora'] },
  ],

  sections: [
    {
      group: 'first-words',
      heading: 'এই নয়টা দিয়ে শুরু',
      short: 'শুরু',
      body: [
        'এগুলো লিখতে পারলে আপনি বাংলা লিখতে পারেন। পাতার বাকিটা খুঁটিনাটি, যেদিন দরকার পড়বে সেদিন দেখে নেবেন।',
      ],
    },

    {
      group: 'traps',
      heading: 'যে বানানগুলো সহজে গুলিয়ে যায়',
      short: 'হোঁচট',
      body: [
        'এগুলোর প্রতিটাই শুদ্ধ বাংলা দেয়, মুশকিলটা সেখানেই। কিছু ভুল হয়নি বলে ধরিয়ে দেওয়ার মতোও কিছু নেই; আপনি শুধু যেটা চেয়েছিলেন তার বদলে অন্য একটা অক্ষর হাতে পেয়েছেন।',
        '<code>oi</code> আর <code>OI</code> এক নয়। ছোট হাতের <code>boi</code> দেয় বই, বড় হাতের <code>bOI</code> দেয় বৈ। দুটোই আসল শব্দ, তাই ইঞ্জিন আপনার হয়ে বেছে নিতে পারে না।',
      ],
    },

    {
      group: 'vowels',
      heading: 'একা বসা স্বরবর্ণ',
      short: 'স্বরবর্ণ',
      body: [
        'শব্দের শুরুতে, কিংবা একা দাঁড়ালে, স্বরবর্ণ এই চেহারাগুলো নেয়।',
        '<code>a</code> আর <code>A</code> একই অক্ষর দেয়, <code>e</code> আর <code>E</code>-ও। ওখানে বড় হাতের অক্ষরের আলাদা কোনো কাজ নেই; মানুষ ওভাবে লেখে বলেই নেওয়া হয়। বড় হাতের অক্ষরের নিজের মানে আছে <code>i</code>/<code>I</code>, <code>u</code>/<code>U</code>, <code>o</code>/<code>O</code>-তে, আর দুই বর্ণের <code>OI</code> ও <code>OU</code>-তে।',
      ],
    },

    {
      group: 'kars',
      heading: 'কার, অর্থাৎ ব্যঞ্জনের সঙ্গে স্বর',
      short: 'কার',
      body: [
        'সেই স্বরগুলোই, এবার জোড়া লেগে। তালিকায় ক-কে ধরে দেখানো হয়েছে; সব ব্যঞ্জনেই নিয়ম এক।',
        'ব্যঞ্জন একা লিখলেই তার ভেতরের অ সঙ্গে থাকে। ওই অ পেতে আলাদা করে কিছু লিখতে হয় না। বরং ওটা সরাতে হলেই কিছু একটা লিখতে হয়।',
      ],
    },

    {
      group: 'consonants',
      heading: 'ব্যঞ্জনবর্ণ',
      short: 'ব্যঞ্জনবর্ণ',
      body: [
        'বাংলা যেভাবে সাজায় সেভাবেই সাজানো, যাতে ধরনটা চোখে পড়ে: অল্পপ্রাণ, মহাপ্রাণ, আর প্রতি বর্গের শেষে নাসিক্য।',
        'ছোট হাতের অক্ষর দন্ত্য বা তালব্য, বড় হাতের মূর্ধন্য। সঙ্গে <code>h</code> দিলে মহাপ্রাণ, তাই <code>k</code> ক আর <code>kh</code> খ।',
        'দুটো বর্ণের দুই কাজ। একা থাকলে <code>y</code> হলো য়, ব্যঞ্জনের পরে বসলে য-ফলা। একা থাকলে <code>w</code> হলো ওয়, ব্যঞ্জনের পরে ব-ফলা। দুটোরই নিজের ভাগ আছে নিচে।',
      ],
    },

    {
      group: 'shortcuts',
      heading: 'সংক্ষেপ, আর বড় হাতের অক্ষর যা করে',
      short: 'সংক্ষেপ',
      body: [
        'কয়েকটা বর্ণে দ্বিতীয় একটা পথ আছে, কারণ মানুষ আসলে ওভাবেই লেখে। <code>ph</code>-এর জায়গায় <code>f</code>, <code>bh</code>-এর জায়গায় <code>v</code>, <code>sh</code>-এর জায়গায় <code>S</code> চলে।',
        'বাক্যের প্রথম অক্ষর ফোন নিজে থেকেই বড় হাতের করে দেয়, তাই বড় হাতের নিজস্ব মানে নেই এমন অক্ষরগুলো ছোট হাতের মানেই ধরে নেয়। এগারোটি বড় হাতের অক্ষরের নিজস্ব মানে আছে। দুটোতেই মানুষ হোঁচট খায়: <code>r</code> মানে র, কিন্তু <code>R</code> মানে ড়। আর <code>C</code> হলো <code>ch</code> লেখার একটা রূপ, তাই <code>Cabi</code> দেয় ছাবি, চাবি নয়।',
      ],
    },

    {
      group: 'inherent-o',
      heading: 'ভেতরের অ, আর কখন <code>o</code> লিখতে হয়',
      short: 'ভেতরের অ',
      body: [
        '<code>o</code>-র কাজ দুটো, আর তাতে গোল বাধে না। দুই ব্যঞ্জনের মাঝে বসলে সে তাদের আলাদা রাখে: <code>kok</code> দেয় কক, যেখানে <code>kk</code> দেয় ক্ক। যুক্তবর্ণের আগে বসলে সে আগের অক্ষরের ভেতরের স্বর।',
        'ওখানে ও-কার চাইলে বড় হাতের অক্ষরটা দিন। <code>kOk</code> দেয় কোক।',
      ],
    },

    {
      group: 'conjuncts',
      heading: 'যুক্তবর্ণ',
      short: 'যুক্তবর্ণ',
      body: [
        'ব্যঞ্জনগুলো পরপর লিখুন, হসন্ত নিজে থেকেই ধরে নেওয়া হবে। তিন ব্যঞ্জনেও আলাদা কিছু লাগে না: <code>ndr</code> দেয় ন্দ্র।',
        'দুই ব্যঞ্জনকে যে <code>o</code> আলাদা রাখে, যুক্তবর্ণ থামানোর কাজটাও তারই। <code>ndor</code> দেয় ন্দর, আর র দাঁড়ায় নিজের পায়ে।',
      ],
    },

    {
      group: 'phola',
      heading: 'য-ফলা আর ব-ফলা',
      short: 'ফলা',
      body: [
        'ফলা দুটোর সংকেত <code>y</code> আর <code>w</code>, আর আগে ব্যঞ্জন থাকলে তবেই এরা ফলা হয়। <code>ky</code> দেয় ক্য, <code>kw</code> দেয় ক্ব। <code>z</code> আর <code>b</code> হলো গোটা অক্ষর য আর ব, নিজে থেকে এরা ফলা হয় না।',
        'য-ফলা তার আগে যা আছে তার সঙ্গেই জুড়ে যায়, আর এতেই ধার করা শব্দগুলো ঠিকঠাক বসে। <code>plYan</code> দেয় প্ল্যান। চারটি বর্ণ একে নেয় না: <code>r</code>, <code>R</code>, <code>Rh</code> আর <code>Ng</code>।',
      ],
    },

    {
      group: 'reph',
      heading: 'রেফ',
      short: 'রেফ',
      body: [
        'ব্যঞ্জনের আগে জোড়া <code>r</code> লিখলে রেফ পড়ে, অক্ষরের মাথার উপরের ওই আঁকশি। <code>rm</code> দেয় রম, দুটো অক্ষর; <code>rrm</code> দেয় র্ম, একটা।',
        'গোটা যুক্তবর্ণের মাথায়ও রেফ বসে, তাই <code>rrkSh</code> দেয় র্ক্ষ।',
      ],
    },

    {
      group: 'nasals',
      heading: 'অনুস্বার, ঙ আর বাকি নাসিক্য বর্ণ',
      short: 'অনুস্বার',
      body: [
        '<code>ng</code> ব্যঞ্জনের আগে আর শব্দের শেষে হলো অনুস্বার ং: <code>bangla</code> দেয় বাংলা, <code>rong</code> দেয় রং। স্বরের আগে এটি সেই স্বর বহন করা ঙ, তাই <code>bhanga</code> দেয় ভাঙা আর <code>rongin</code> দেয় রঙিন। <code>Ng</code> সব জায়গাতেই ঙ, আর <code>ngg</code> ও <code>nggh</code> হলো ঙ্গ আর ঙ্ঘ যুক্তবর্ণের সংক্ষেপ।',
        'ওই সংক্ষেপ যেখানে চান না, সেখানে বড় হাতের <code>M</code> জোর করে অনুস্বার বসায়।',
        'ঞ্জ কীভাবে লিখবেন সেটা জানতে এসে থাকলে: <code>nj</code>, কিংবা বর্ণ দুটো আলাদা করে লিখতে চাইলে <code>NGj</code>।',
      ],
    },

    {
      group: 'jna',
      heading: 'জ্ঞ',
      short: 'জ্ঞ',
      body: [
        'জ্ঞ লেখা হয় জ আর ঞ দিয়ে, পড়া হয় দুটোর কোনোটাই নয়, তাই ঢোকার পথ দুটি, আর দুটিই একই জায়গায় পৌঁছায়। বর্ণ দুটো আলাদা করে <code>jNG</code>, কিংবা মুখে যা বলি সেটাই, <code>gg</code>। ইঞ্জিন <span class="latin">0.11</span> থেকে <code>jn</code> আর তৃতীয় পথ নয়: অভ্র ফোনেটিকের মতোই তাতে আলাদা দুটি অক্ষর বসে, জ আর ন।',
      ],
    },

    {
      group: 'marks',
      heading: 'চন্দ্রবিন্দু আর বিসর্গ',
      short: 'চন্দ্রবিন্দু',
      body: [
        '<code>^</code> লেখে চন্দ্রবিন্দু, আর সে বসে যে স্বরকে নাসিক্য করছে তার পরে। একই চিহ্নে পৌঁছানোর দ্বিতীয় পথ <code>qq</code>।',
        'অক্ষরের পাশে বা শব্দের কিনারায় <code>:</code> লেখে বিসর্গ, তাই <code>du:kho</code> দেয় দুঃখ। দুটি অঙ্কের মাঝে এটি সাধারণ কোলনই থাকে, আর তাতেই ঘড়ির সময় টিকে যায়: <code>9:45</code> দেয় ৯:৪৫।',
      ],
    },

    {
      group: 'numerals',
      heading: 'বাংলা সংখ্যা, টাকার চিহ্ন আর দাঁড়ি',
      short: 'সংখ্যা',
      body: [
        'ইংরেজি অঙ্ক বাংলা সংখ্যা হয়ে যায়, আর ডলারের কি-তে পড়ে টাকার চিহ্ন।',
        'ফুলস্টপ কোথায় বসেছে সেটা দেখে ইঞ্জিন নিজেই ঠিক করে নেয়: অঙ্কের মাঝে সে দশমিক বিন্দুই থাকে, বাক্যের শেষে হয়ে যায় দাঁড়ি। সংখ্যায় কার বসে না, যুক্তবর্ণও হয় না।',
      ],
    },

    {
      group: 'loanwords',
      heading: 'ইংরেজি বর্ণ আর ধার করা শব্দ',
      short: 'ধার করা শব্দ',
      body: [
        '<code>q</code> আর <code>x</code>-এর নিজের কোনো বাংলা ধ্বনি নেই, তবু দুটোর একটাও লাতিন চেহারায় বেরিয়ে আসে না। বাংলা লেখা এতদিনে যে রীতিতে থিতু হয়েছে, দুটোই সেই রীতি ধরে।',
        'একা থাকলে <code>w</code> হলো ওয়, আর এভাবেই <code>waTar</code> দেয় ওয়াটার। ধার করা বেশির ভাগ শব্দে যে অ্যা লাগে, সেটা <code>aY</code>: <code>aYp</code> দেয় অ্যাপ।',
        // The two Bangla strings below differ by one U+200D: র‍্য carries the ZWJ, র্য does not.
        '<code>rZ</code> সরু একটা সংকেত, কাজ একটাই। র‍্যাব-এর মতো বানানে <span class="latin" lang="en">ZWJ</span> দিয়ে জোড়া যে র‍্য লাগে, এটি সেটাই লেখে, সত্যিকারের যুক্তবর্ণ র্য থেকে যার চেহারা আলাদা। অন্য জায়গায় একলা <code>Z</code> মিলিয়ে যায় য-তে, তাই <code>namaZ</code> দেয় নামায।',
      ],
    },

    {
      group: 'hasant',
      heading: 'হসন্ত নিজে লেখা',
      short: 'হসন্ত',
      body: [
        'দুটো কমা, <code>,,</code>, খালি হসন্ত লেখে। চিহ্নটা চোখে দেখতে চাইলে, কিংবা নিয়ম নিজে থেকে যেখানে ভাগ করত না সেখানে ভাগ চাইলে, এটা কাজে লাগে।',
        'হসন্ত ভেতরের স্বরটাকে মেরে ফেলে, কাজেই মারার মতো একটা স্বর তার লাগে। কার বসানোর পরে আর সরানোর কিছু থাকে না, তাই সংকেতটা ফেলে দেওয়া হয়।',
      ],
    },

    {
      group: 'khanda-ta',
      heading: 'খণ্ড ত',
      short: 'খণ্ড ত',
      body: [
        'এটা হাতে লিখতে হবে খুব কমই, কারণ <code>ts</code> নিজেই বানিয়ে দেয়। আলাদা করে লেখার দরকার পড়ে শব্দের শেষে, যেখানে পরে কিছু নেই বলে আপনাআপনি হয় না: <code>t</code> লিখে তার পরে দুটো ব্যাকটিক।',
        'আইফোন ও আইপ্যাডের কিবোর্ডে <code>tq</code> লিখলেও এটি পাওয়া যায়, কারণ ফোনে ব্যাকটিক দুই স্তর নিচে। এর পরে একবার ব্যাকস্পেস চাপলে থাকে <code>t</code>।',
      ],
    },
  ],

  columnHeads: { roman: 'লিখুন', bangla: 'পাবেন', note: 'টীকা' },

  /*
    Labels for the controls, not copy. The placeholder stays ASCII: it sits in
    a monospaced field, and Bangla in that face has nothing to fall back on.
  */
  tools: {
    indexHeading: 'এই পাতায়',
    filterLabel: 'নিয়ম খুঁজুন',
    filterPlaceholder: 'kSh',
    count: '{total}টির মধ্যে {shown}টি',
    empty: '{query}, কিছু মেলেনি।',
    clear: 'মুছুন',
    copy: 'কপি করুন',
    copied: 'কপি হয়েছে',
  },

  fromAvro: {
    heading: 'অভ্র থেকে আসছেন যাঁরা',
    short: 'অভ্র থেকে',
    body: [
      'এই পাতা যাঁরা পড়ছেন, তাঁদের বেশির ভাগই বাংলা লেখা শিখেছেন অভ্র ফোনেটিকে, আর যা জানেন তার প্রায় সবটাই এখানে অবিকল কাজ করে। <code>x</code> ক্স, <code>q</code> ক, <code>v</code> ভ, <code>f</code> ফ, <code>S</code> শ, <code>gg</code> জ্ঞ, <code>ng</code> অনুস্বার, <code>NG</code> ঞ, <code>$</code> টাকার চিহ্ন, <code>^</code> চন্দ্রবিন্দু, <code>,,</code> হসন্ত, আর বাক্যের শেষের ফুলস্টপ দাঁড়ি। পাশাপাশি ব্যঞ্জন এখানেও জুড়ে যায়, <code>o</code> এখানেও ভেতরের স্বর লেখে, জোড়া <code>r</code> এখানেও রেফ। ইঞ্জিন <span class="latin">0.11</span> থেকে আরও দুটি বানান অভ্রের সঙ্গে মেলে: শব্দের শেষে ফলার পরে ছোট হাতের <code>o</code> ভেতরের অ, তাই <code>bishwo</code> দেয় বিশ্ব, আর <code>nc</code> জুড়ে যায়, তাই <code>oncol</code> দেয় অঞ্চল। তালিকাটা লম্বা, কারণ এর বেশির ভাগ অভ্রই থিতু করে গেছে, আর অভ্র যা থিতু করেছে, বাংলা এখন ওভাবেই লেখা হয়।',
      'যেখানে দুটো আলাদা, সেখানকার কারণ প্রতিবারই এক। নিয়মে বিকল্প যোগ হয় কেবল তখনই, যখন তার পিছনে ধ্বনিগত, বানানগত বা হাতের সুবিধার কারণ আছে, তাই প্রতিটা সংকেতকে নিজের পায়ে দাঁড়াতে হয়। নিয়মটা ইঞ্জিনের <span class="latin" lang="en">README</span>-তেই লেখা, আর এ কারণেই নিচের তালিকাটা ছোট।',
      '<strong>দীর্ঘ স্বর বড় হাতের অক্ষরে, একই অক্ষর দুবার লিখে নয়।</strong> অভ্র ফোনেটিকে <code>ee</code> দেয় ঈ আর <code>oo</code> দেয় উ। অবাধ জোড়া স্বরকে দুটো স্বর হিসেবেই পড়ে। দৈর্ঘ্য থাকে বড় হাতের অক্ষরে, ঈ মানে <code>I</code>, ঊ মানে <code>U</code>। অভ্যাসগুলোর মধ্যে এটাই আগে বদলে নেওয়া ভালো, কারণ প্রথম বাক্যেই এটা হোঁচট খাওয়াবে।',
      '<strong>দ্বিস্বরও বড় হাতের।</strong> <code>OI</code> দেয় ঐ, <code>OU</code> দেয় ঔ। ছোট হাতের <code>oi</code> পরপর দুটো স্বর, তাই <code>boi</code> দেয় বই আর <code>bOI</code> দেয় বৈ।',
      '<strong>একা থাকলে <code>w</code> হলো ওয়।</strong> অবাধে একা <code>w</code> মানে ওয়, ধার করা শব্দে যেটাই দরকার: <code>waTar</code> দেয় ওয়াটার। অভ্র ফোনেটিকে একা <code>w</code> দেয় ও। ব্যঞ্জনের পরে দুটোই এক: <code>kw</code> অভ্রেও ক্ব, অবাধেও ক্ব।',
      '<strong>খণ্ড ত-এর নিজের সংকেত আছে।</strong> শব্দের ভেতরে <code>s</code>-এর আগে <code>t</code> নিজেই সেটি বানিয়ে দেয়: <code>utsob</code> দেয় উৎসব। শব্দের শেষে, কিংবা অন্য যেখানে সেটি একা দাঁড়ায়, <code>t</code> লিখে তার পরে দুটো ব্যাকটিক: <code>hoThat``</code> দেয় হঠাৎ।',
      'অভ্র সম্পর্কে এখানে যা বলা হয়েছে তা পড়া হয়েছে <span class="latin" lang="en">OmicronLab</span>-এর <span class="latin" lang="en">pyAvroPhonetic</span> থেকে, ২০২৬ সালের আগস্টে। অভ্র ফোনেটিকের নিয়ম কোথাও আনুষ্ঠানিকভাবে প্রকাশিত নয়, তাই এখানে ওই নিয়মগুলোরই কথা বলা হচ্ছে, এই পদ্ধতি যত কিবোর্ড নিয়েছে তাদের সবার কথা নয়।',
    ],
  },

  // Rendered as the last paragraph of the from-avro section. Nothing here may
  // read as a correction of Avro.
  closing:
    'অবাধ অভ্রের সঙ্গে হুবহু মেলে না, মেলার দাবিও করে না। কোনো শব্দ যদি আপনি যা ভেবেছিলেন তার চেয়ে অন্য চেহারায় আসে, এই পাতাটাই তার রেফারেন্স।',

  strict: {
    heading: 'বাক্স যদি আপনার লেখা যেমন ছিল তেমনই ফেরত দেয়',
    short: 'অবিকল ফেরত',
    id: 'strict',
    body: [
      'বাক্স হয় গোটা লাইনটা বদলায়, নয়তো কিছুই বদলায় না। সে নেয় না এমন একটা অক্ষর থাকলেই পুরো লাইনটা আপনি যেমন লিখেছেন ঠিক তেমনই ফিরে আসে। সাধারণত এর কারণ সেইসব চিহ্ন, যেগুলো ফোন বা ওয়ার্ড প্রসেসর আপনার হয়ে বসিয়ে দেয়: এম ড্যাশ, এন ড্যাশ, কোঁকড়ানো উদ্ধৃতিচিহ্ন, আর এক অক্ষরের ইলিপসিস। সাধারণ <span class="latin" lang="en">ASCII</span> যতিচিহ্নে কোনো সমস্যা নেই।',
      'কিবোর্ডে লিখতে গিয়ে এর দেখা পাবেন না, কারণ কিবোর্ড এক শব্দ করে বসায় আর যতিচিহ্ন যায় আলাদাভাবে। এটা সামনে আসে উপরের বাক্সে, খেলাঘরে, আর কমান্ড লাইনের টুল ঘিরে লেখা যেকোনো স্ক্রিপ্টে।',
    ],
  },

  tryIt: {
    heading: 'লিখে দেখুন',
    short: 'লিখে দেখুন',
    id: 'try',
    body: [
      'ইঞ্জিনের লেখার নিয়মগুলোই চলছে, আপনার ব্রাউজারে। এই পাতার নিয়ম ছাড়া সে আর কিছু মানে না: অটোকারেক্ট নেই, পরের শব্দের পরামর্শও নেই।',
      'ইঞ্জিনের নিজের খেলাঘর, যেখানে অটোকারেক্ট আর পরের শব্দের পরামর্শও যোগ হয়, আছে <a href="https://obadh.unmukto.org/playground/"><span class="latin" lang="en">obadh.unmukto.org/playground</span></a>-এ। এই পাতার কিছু যদি আপনাকে অপ্রত্যাশিত কোনো অক্ষর দেয়, <a href="/bn/contribute/#reporting-something-that-is-wrong">রিপোর্টে কী থাকলে তা যাচাই করা যায়</a> আছে অবদানের পাতায়।',
    ],
  },
};

/**
 * The note column, in Bangla, keyed by the row's `roman` in src/data/scheme.ts.
 * SchemeTable falls back to the English note for any key that is missing, so
 * every one of the 176 rows has an entry here.
 *
 * Three of them are not translations at all. A note that glosses a Bangla word
 * for a Bangla reader says nothing, so those rows carry what the row actually
 * teaches instead. The empty strings are deliberate for the same reason: the
 * English note there is a romanization (`ga`, `pa`, `ma`), which is a reading
 * aid for someone who cannot read গ, প, ম.
 *
 * `bangla`, `k` and `w` each appear in two groups, and a Record has one key
 * per roman, so their note has to hold in both places.
 */
export const schemeNotesBn: Record<string, string> = {
  // first-words
  ami: 'শেষের ছোট হাতের i দেয় ই-কার',
  tumi: 'ছোট হাতের t দন্ত্য ত, বড় হাতের T হতো মূর্ধন্য ট',
  bangla: 'ng মানে অনুস্বার ং',
  bhaSha: 'Sh মানে ষ, sh মানে শ',
  boi: 'ছোট হাতের oi মানে ঐ নয়, এখানে ব আর ই',
  bhat: 'bh মানে ভ, v লিখলেও হয়',
  bhalObasa: 'বড় হাতের O দেয় ও-কার, তাই bhalO থেকে ভালো',
  dhonyobad: 'ny জুড়ে হয় ন্য',
  // arO/আরো is in pairs.ts, verified. The two spellings are different words.
  'bhaSha hOk aroO unmukt': 'arO দিলে আসে আরো; আরও চাই বলেই aroO',

  // vowels
  o: 'ভেতরের স্বরটাই, আলাদা করে লেখা',
  a: 'বড় হাতের A-ও একই',
  A: 'ছোট হাতের a-র মতোই',
  i: 'হ্রস্ব ই',
  I: 'দীর্ঘ ঈ; বড় হাতের অক্ষর মানে দীর্ঘ স্বর',
  u: 'হ্রস্ব উ',
  U: 'দীর্ঘ ঊ',
  e: 'বড় হাতের E-ও একই',
  E: 'ছোট হাতের e-র মতোই',
  OI: 'বড় হাতের O আর বড় হাতের I',
  O: 'দীর্ঘ ও',
  OU: 'বড় হাতের O আর বড় হাতের U',
  rri: 'একটাই সংকেত, আলাদা করে r, r আর i নয়',
  aY: 'অ্যা; AY লিখলেও একই',
  AY: 'aY-এর বড় হাতের রূপ',

  // kars, `k` also stands in the consonant table, so this note holds in both.
  k: 'ব্যঞ্জন একা লিখলেই ভেতরের অ সঙ্গে থাকে',
  ka: 'আ-কার',
  ki: 'ই-কার',
  kI: 'ঈ-কার',
  ku: 'উ-কার',
  kU: 'ঊ-কার',
  ke: 'এ-কার',
  kOI: 'ঐ-কার',
  kO: 'ও-কার',
  kOU: 'ঔ-কার',
  krri: 'ঋ-কার',
  kaY: 'য-ফলার সঙ্গে আ-কার; kAY লিখলেও একই',

  // consonants
  kh: 'Kh আর KH-ও চলে',
  g: '',
  gh: 'Gh আর GH-ও চলে',
  Ng: 'বড় হাতের N-এর সঙ্গে ছোট হাতের g',
  c: 'একটা c-ই, ch নয়',
  ch: 'chh, C, Ch, CH, Chh, CHH, সবই চলে',
  j: 'বর্গীয় জ; J-ও চলে',
  jh: 'Jh আর JH-ও চলে',
  NG: 'বড় হাতের N-এর সঙ্গে বড় হাতের G',
  T: 'মূর্ধন্য ট; বড় হাতের T',
  Th: 'মূর্ধন্য ঠ; TH-ও চলে',
  D: 'মূর্ধন্য ড; বড় হাতের D',
  Dh: 'মূর্ধন্য ঢ; DH-ও চলে',
  N: 'মূর্ধন্য ণ; বড় হাতের N',
  t: 'দন্ত্য ত; ছোট হাতের t',
  th: 'দন্ত্য থ',
  d: 'দন্ত্য দ; ছোট হাতের d',
  dh: 'দন্ত্য ধ',
  n: 'দন্ত্য ন; ছোট হাতের n',
  p: '',
  ph: 'f লিখলেও হয়',
  b: '',
  bh: 'v লিখলেও হয়',
  m: '',
  z: 'অন্তঃস্থ য, গোটা অক্ষর; ফলা হলো y',
  r: '',
  l: '',
  sh: 'তালব্য শ; S-ও চলে',
  Sh: 'মূর্ধন্য ষ; SH-ও চলে',
  s: 'দন্ত্য স',
  h: '',
  R: 'ছোট হাতের r হলো র',
  Rh: 'বড় হাতের R-এর সঙ্গে h',
  y: 'একা থাকলে য়; ব্যঞ্জনের পরে য-ফলা',
  // `w` also stands in the loanword table.
  w: 'একা থাকলে ওয়; ব্যঞ্জনের পরে ব-ফলা',

  // shortcuts
  f: 'ph-এর জায়গায়',
  v: 'bh-এর জায়গায়',
  S: 'sh-এর জায়গায়',
  Kh: 'kh-এর প্রথম অক্ষর বড় হাতের',
  KH: 'kh পুরোটা বড় হাতের',
  CHH: 'chh পুরোটা বড় হাতের',
  Y: 'y-এর মতোই, শুধু aY আলাদা, সেটি অ্যা',
  Biggan: 'ফোন প্রথম অক্ষর বড় করে দিলেও চলে: B পড়ে b হিসেবে',
  Khela: 'বড় হাতের K পড়ে k হিসেবে',

  // inherent-o
  kk: 'পরপর দুই ব্যঞ্জন জুড়ে যুক্তবর্ণ',
  kok: 'মাঝে ছোট হাতের o থাকলে আলাদা থাকে',
  kOk: 'বড় হাতের O দেয় চোখে দেখা ও-কার',
  amora: 'o না দিলে হতো আম্রা',
  nomoskar: 'n আর m-এর পরের o প্রতিটি অক্ষরকে আলাদা রাখে',
  bhokt: 'যুক্তবর্ণের আগের o আলাদা করে না, ভেতরের স্বর দেয়',
  shokti: 'একই ধরন',

  // conjuncts
  kt: 'সবচেয়ে চেনা যুক্তবর্ণ',
  kSh: 'k-এর সঙ্গে মূর্ধন্য Sh',
  ndr: 'তিন ব্যঞ্জন পরপর জুড়ে যায়',
  ntro: 'ntr দিলেও একই যুক্তবর্ণ; শেষে বন্ধ করার আর কিছু নেই',
  chatro: 'ত আর র মিলে ত্র',
  proshno: 'এক শব্দে দুটো যুক্তবর্ণ, প্র আর শ্ন',
  bondhu: 'ন্ধ-র নিচে উ-কার',
  swadhIn: 'sw দেয় স্ব; দীর্ঘ ঈ-কার বড় হাতের I-তে',

  // phola
  ky: 'ব্যঞ্জনের পরে y মানে য-ফলা',
  kw: 'ব্যঞ্জনের পরে w মানে ব-ফলা',
  zy: 'গোটা অক্ষর z-এর সঙ্গে য-ফলা',
  bw: 'গোটা অক্ষর b-এর সঙ্গে ব-ফলা',
  mw: 'm-এর সঙ্গে ব-ফলা',
  mwr: 'তার পরে আরেকটা ব্যঞ্জন',
  swopno: 'sw দেয় স্ব, তারপর pn দেয় প্ন',
  jyame: 'jy দেয় জ্য, সঙ্গে আ-কার',
  plYan: 'য-ফলা গোটা যুক্তবর্ণের সঙ্গেও বসে',
  blYak: 'ধার করা শব্দেও একই',
  flYaT: 'একই',
  kz: 'z গোটা অক্ষর য-ই থাকে, যুক্তবর্ণ হয় না',
  kb: 'b গোটা অক্ষর ব-ই থাকে',

  // reph
  rrk: 'ব্যঞ্জনের আগে জোড়া r মানে রেফ',
  rrm: 'ম-এর মাথায় রেফ',
  korrmo: 'ko-র পরে rr, তারপর mo',
  sorrbo: 'একই গড়ন',
  rrkSh: 'গোটা যুক্তবর্ণের মাথায় রেফ',
  tUrry: 'ঊ-কার বড় হাতের U-তে, তারপর য-এর মাথায় রেফ',
  kibOrrD: 'রেফের নিচে মূর্ধন্য ড',

  // hasant
  ',,': 'দুটো কমা মানে খালি হসন্ত',
  'k,,': 'ভেতরের অ মুছে যাওয়া ক',
  'k,,k': 'kk-এর সেই যুক্তবর্ণই, লম্বা পথে',
  'k,,y': 'ky-এর মতোই, লম্বা পথে',
  'n,,d,,r,,': 'শেষে চোখে দেখা হসন্ত রেখে যুক্তবর্ণ',

  // khanda-ta
  't``': 't-এর পরে দুটো ব্যাকটিক',
  'T``': 'বড় হাতের T-তেও হয়',
  utsob: 'শব্দের ভেতরে ts নিজেই ৎ বানায়',
  'bidyut``': 'শব্দের শেষে আলাদা করে লিখতে হয়',
  'rrt``': 'খণ্ড ত-এর মাথায় রেফ',

  // nasals
  songket: 'ক-এর আগে অনুস্বার, ঙ নয়',
  oNgko: 'বড় হাতের N-এর সঙ্গে g মানে ব্যঞ্জন ঙ',
  baNgali: 'এখানে অনুস্বার নয়, ঙ',
  bonggo: 'ngg হলো ঙ্গ-র সংক্ষেপ',
  ngghAt: 'nggh হলো ঙ্ঘ-র সংক্ষেপ',
  sMgo: 'g-এর আগে বড় হাতের M জোর করে অনুস্বার বসায়',
  sMgho: 'gh-এর আগেও একই',
  nj: 'ঞ্জ যুক্তবর্ণ',
  NGj: 'সেই একই যুক্তবর্ণ, বর্ণ ধরে ধরে',
  jinjira: 'শব্দের ভেতরেও nj একইভাবে বসে',

  // jna
  jNG: 'বর্ণ দুটো ধরে ধরে, জ আর ঞ',
  gg: 'উচ্চারণ ধরে সংক্ষেপ',
  jn: 'এই যুক্তবর্ণ নয়: আলাদা দুটি অক্ষর, অভ্রের মতোই',
  ggan: 'মুখে যেমন বলি, লিখলেও তেমন',
  biggan: 'শব্দের ভেতরেও gg চলে',

  // marks
  'ka^': '^ চিহ্নে চন্দ্রবিন্দু',
  'ba^ka': 'চন্দ্রবিন্দু বসে স্বরের পরে',
  'ha^s': 'আ-কারের পরেই ^',
  'cA^d': 'বড় হাতের A-ও আ-কার দেয়',
  'ku:': 'কোলনে বিসর্গ',
  'du:kho': 'উ-কারের পরে কোলন',
  qq: 'চন্দ্রবিন্দুর আরেক সংকেত',

  // numerals
  '0123456789': 'ইংরেজি অঙ্ক বাংলা সংখ্যা হয়ে যায়',
  $: 'ডলারের কি-তে টাকার চিহ্ন',
  $500: 'টাকা আর সংখ্যা একসঙ্গে',
  'ami.': 'বাক্যের শেষের ফুলস্টপ হয় দাঁড়ি',
  '12.34': 'অঙ্কের মাঝে দশমিক বিন্দুই থাকে',
  '12.34.': 'শেষেরটা তবু দাঁড়ি',

  // loanwords
  q: 'q-এর নিজের বাংলা ধ্বনি নেই; থিতু হয় ক-তে',
  iraq: 'শেষের q-ও ক',
  qatar: 'শুরুর q-ও ক',
  x: 'x মানে ক্স যুক্তবর্ণ',
  box: 'শব্দের শেষে x',
  fix: 'f দেয় ফ, তারপর x',
  koxbajar: 'শব্দের মাঝে x',
  waTar: 'শুরুতে w, মাঝে মূর্ধন্য T',
  aYp: 'ধার করা শব্দের সেই অ্যা',
  rZab: 'rZ লেখে ZWJ দিয়ে জোড়া র‍্য, যুক্তবর্ণ র্য নয়',

  // traps
  bir: 'ছোট হাতের i হ্রস্ব',
  bIr: 'বড় হাতের I দীর্ঘ',
  zoy: 'o-তে z শেষ, তাই y আলাদা য়',
  ay: 'ছোট হাতের ay মানে আ আর য়',
  bOI: 'বড় হাতের OI দেয় ঐ-কার; ছোট হাতের boi ছিল ব আর ই',
  rya: 'র য-ফলা নেয় না, তাই র আর য়া',
  aa: 'জোড়া স্বর দীর্ঘ স্বরের সংক্ষেপ নয়',
  kaa: 'যা লেখা হয় ঠিক তা-ই বসে',
  tiyw: 'iyw মানে দীর্ঘ ঈ-কার, পিছনে য়',
  jatiywta: 'শব্দের মাঝেও iyw একইভাবে বসে',
};
