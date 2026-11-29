import type { BlockContent } from '../types';
import { LINKS, SITE } from '../../config';
import { licenseMeaning as meaning, licenseNameBn as licBn } from '../../lib/licenses';

// ছয়টি ব্লক, পাঠকের চাওয়ার ক্রমেই: কী, কোথা থেকে এল, কেন আন্দাজে কিছু করে না,
// নামটি, কার হাতে তৈরি, লাইসেন্স।
//
// Terminology is settled in src/copy/GLOSSARY.bn.md.
//
// Bangla numerals in running prose; Latin digits for versions, sizes and figures
// a maintainer checks against a file (0.9.4 · 1.0 · 845,461 · 502 KB · 28.6 MB).
//
// This page does not gloss অবাধ: telling a Bangla reader what their own everyday
// word means is an insult with good manners. The English page glosses because it
// must. It also does not print the tagline twice, the section quotes
// OmicronLab's line, and the page ends on Obadh's.
//
// § where-it-came-from, § the-name and § the-license are settled in substance.
export const about: BlockContent = {
  meta: {
    title: 'অবাধের পরিচয়, আর অভ্র যা শুরু করেছিল',
    description:
      'অবাধ কী করে, অভ্র কীবোর্ডের কাছে তার কী ঋণ, কেন সে আন্দাজে কোনো শব্দ বসায় না, আর কার হাতে তৈরি।',
    ogImage: 'about.png',
    ogImageAlt: 'অবাধের লাইন, ভাষা হোক আরও উন্মুক্ত',
  },

  eyebrow: 'পরিচিতি',
  heading: 'অবাধ কী, আর এল কোথা থেকে',
  standfirst: 'ফ্রি একটি বাংলা কিবোর্ড, আর কুড়ি বছরের পুরোনো যে ভাবনার সে ধারাবাহিকতা।',

  blocks: [
    {
      kind: 'facts',
      id: 'the-short-version',
      heading: 'সংক্ষেপে',
      items: [
        {
          term: 'এখন',
          value: 'আইওএস 18 বা পরের আইফোন ও আইপ্যাড। ম্যাকওএস 15 বা পরের ম্যাক। অ্যান্ড্রয়েড 8.0 বা পরের সংস্করণ।',
        },
        {
          term: 'এখনো নয়',
          value:
            'লিনাক্স, উইন্ডোজ আর ক্রোমওএস। তিনটির কোনোটিই কেউ শুরু করেনি, আর <a href="/bn/contribute/#the-platforms-that-need-someone">একটি আপনারও হতে পারে</a>।',
        },
        { term: 'দাম', value: 'ব্যবহার করতে খরচ নেই। বিজ্ঞাপন নেই, সাইন ইন করার কিছু নেই।' },
        {
          term: 'লাইসেন্স',
          value: `ইঞ্জিন ${SITE.versions.engine}, ${licBn('engine')}। আইফোন ও আইপ্যাডের অ্যাপ ${SITE.versions.ios}, ${licBn('ios')}। ম্যাক অ্যাপ ${SITE.versions.macos}, ${licBn('macos')}। অ্যান্ড্রয়েড অ্যাপ ${SITE.versions.android}, ${licBn('android')}।`,
        },
        {
          term: 'বানিয়েছে',
          value: '<a href="https://unmukto.org">উন্মুক্ত</a>, একটি ওপেন সোর্স সমষ্টি।',
        },
      ],
    },

    {
      kind: 'prose',
      id: 'where-it-came-from',
      heading: 'এল কোথা থেকে',
      body: [
        'বছর পনেরো ধরে কম্পিউটারে বাংলা লিখতে হলে আগে সফটওয়্যার কিনতে হতো, তারপর একটা লেআউট শিখতে হতো। যা তৈরি হতো তা ফন্ট-এনকোডেড লেখা, একই মালিকানাধীন ফন্ট আছে, এমন যন্ত্র ছাড়া আর কোথাও পড়া যেত না। তারপর একজন ছাত্র সেটি বদলে দিলেন।',
      ],
    },

    {
      kind: 'cards',
      layout: 'rows',
      items: [
        {
          name: '২৬ মার্চ ২০০৩',
          body: 'ময়মনসিংহ মেডিকেল কলেজের ছাত্র মেহদী হাসান খান ছাড়েন সেই সফটওয়্যারের প্রথম সংস্করণ, যা পরে হয় অভ্র কীবোর্ড। ২৬ মার্চ বাংলাদেশের স্বাধীনতা দিবস।',
        },
        {
          name: '২১ এপ্রিল ২০০৩',
          body: '০.৯.০ সংস্করণে আসে অভ্র নামটি। রিফাত উন নবী, তানবিন ইসলাম সিয়াম আর শাবাব মুস্তাফা তাঁর সঙ্গে কৃতিত্ব ভাগ করে নেন। তাঁরা প্রকাশ করেন ওমিক্রনল্যাব নামে, গুটিকয় মানুষ, কোনো কোম্পানি নয়।',
        },
        {
          name: 'তার পরের বছরগুলো',
          body: 'অভ্রর দাম ছিল না, লিখত ইউনিকোড, আর লেখা যেত ধ্বনি ধরে। একটি প্রজন্ম ওভাবেই নিজের ভাষা লিখতে শিখল, লেআউট আর শেখাই হলো না।',
        },
        {
          name: 'ফেব্রুয়ারি ২০২৫',
          body: 'অভ্রর জন্য বিজ্ঞান ও প্রযুক্তিতে একুশে পদক পান চারজনই। ঘোষণা এসেছিল কেবল মেহদী হাসান খানের নামে; তিনি বাকি তিনজনের নাম যোগ করতে বলেন, আর মন্ত্রণালয় সেটিকে যৌথ পুরস্কার করে।',
        },
      ],
    },

    {
      kind: 'quote',
      text: 'ভাষা হোক উন্মুক্ত',
      lang: 'bn',
      note: 'ওমিক্রনল্যাবের সাইটের সেই একটি লাইন।',
    },

    {
      kind: 'prose',
      body: [
        'অবাধের লাইনটি তাতে একটি শব্দ যোগ করে। এটি অভ্রর নতুন করে লেখা নয়, ফর্কও নয়: কোনো কোড ভাগাভাগি নেই, আর রোমান স্কিমটি নিজের, পুরোটা লেখা আছে <a href="/bn/guide/">লেখার নিয়মের পাতায়</a>, সঙ্গে <a href="/bn/guide/#from-avro">অভ্রর অভ্যাস নিয়ে যাঁরা আসছেন তাঁদের জন্য একটি অংশ</a>। ওমিক্রনল্যাবের কেউ এই প্রকল্পে নেই, আর এখানকার কিছুই তাঁদের সমর্থন নয়।',
        'অভ্র থেকে যা নেওয়া, তা হলো ভাবনাটুকু: নিজের ভাষা লেখার উপায় কিনতে হবে না, আর কেউ তা ফিরিয়ে নিতেও পারবে না।',
      ],
    },

    {
      kind: 'prose',
      id: 'how-it-is-built',
      heading: 'কেন আন্দাজে কিছু করে না',
      body: [
        'এমন একটি শব্দ লিখুন যা কেউ কখনো লেখেনি (বন্ধুর নাম, নিজের গ্রাম, ১৯২২-এর বানানে নজরুলের একটি লাইন) অবাধ প্রতিবারই সেটি একইভাবে ঠিক তুলে আনবে।',
        'রোমানকে যে স্তরটি বাংলা করে, তার ভেতরে কোনো অভিধান নেই। <code>kt</code> থেকে <span lang="bn">ক্ত</span> হয় কারণ একটি নিয়ম বলে ব্যঞ্জনে ব্যঞ্জনে মিললে যুক্ত হয়, আর সেই নিয়মটি <a href="https://github.com/unmukto-org/obadh_engine">রিপোজিটরির</a> একটি ফাইল, তার উপরে টেস্ট আছে।',
        'সংশোধন আলাদা স্তর, আর সে কেবল শব্দভাণ্ডারের শব্দই প্রস্তাব করে। ইঞ্জিন <span class="latin">0.10</span> থেকে এই স্তরে আছে একটি মডেল, মানুষ ঘরোয়াভাবে বাংলা যে বানানে লেখেন তা থেকে শেখা, যেমন <span lang="bn">ভালো</span>-র জন্য <code>valo</code>, <span lang="bn">প্লিজ</span>-এর জন্য <code>plz</code>। মানুষের রোমান হরফে লেখা একটি উন্মুক্ত বেঞ্চমার্কে প্রথম তিনটি পরামর্শের মধ্যে ঠিক শব্দটি থাকছে উইকিপিডিয়ার বাক্যে <span class="latin">95.1%</span> আর সোশ্যাল মিডিয়ার মন্তব্যে <span class="latin">93.0%</span> ক্ষেত্রে, আগে যা ছিল <span class="latin">67.6%</span> আর <span class="latin">59.4%</span>। নিশ্চিত হলে তবেই স্পেস একটি সংশোধন বসায়, আর ব্যাকস্পেস চাপলে আপনার লেখাটি ফিরে আসে। এক বা দুই অক্ষরের শব্দ, আর বড় হাতের অক্ষর দিয়ে লেখা শব্দ কখনো বদলানো হয় না। গালি আর অশ্লীল শব্দ কখনো পরামর্শে আসে না, ইউনিকোডের যে বানানেই হোক; তবে আপনি যেকোনো শব্দই লিখতে পারেন।',
      ],
    },

    {
      kind: 'prose',
      id: 'the-name',
      heading: 'নামটি',
      body: [
        '<code>obadhe bangla likhun</code> লিখলে ইঞ্জিন ফিরিয়ে দেয় <span lang="bn">অবাধে বাংলা লিখুন</span>।',
      ],
    },

    {
      kind: 'prose',
      id: 'who-makes-it',
      heading: 'কারা বানায়',
      body: [
        '<a href="https://unmukto.org">উন্মুক্ত</a> একটি ওপেন সোর্স সমষ্টি, যারা বাংলা ভাষা আর বাংলাদেশের জন্য ফ্রি সফটওয়্যার বানায় ও রক্ষণাবেক্ষণ করে। অবাধ তারই একটি প্রকল্প।',
        'দলটি ছোট, আর যেসব কাজে সাহায্য হয় তার অনেকটাই <a href="/bn/contribute/">কোড নয়</a>।',
      ],
    },

    {
      kind: 'prose',
      // Names from SITE.licenses, meanings from src/lib/licenses.ts, as on en.ts.
      id: 'the-license',
      heading: 'লাইসেন্স',
      body: [
        'অবাধের প্রতিটি অংশ ওপেন সোর্স, আর প্রতিটির লাইসেন্স আলাদা। কোনোটির সঙ্গেই ওয়ারেন্টি নেই।',
        `ইঞ্জিন ${licBn('engine')} লাইসেন্সে: ${meaning('engine', 'bn')}`,
        `আইফোন ও আইপ্যাডের অ্যাপ ${licBn('ios')} লাইসেন্সে: ${meaning('ios', 'bn')}`,
        `ম্যাকের অ্যাপ ${licBn('macos')} লাইসেন্সে: ${meaning('macos', 'bn')}`,
        `অ্যান্ড্রয়েডের অ্যাপ ${licBn('android')} লাইসেন্সে, কারণ সেটি হেলিবোর্ড কিবোর্ডের উপরে বানানো: ${meaning('android', 'bn')}`,
        `ভয়েস টাইপিংয়ের মডেল ${licBn('speech')} লাইসেন্সে, <a href="${LINKS.github.speech}">যে রিপোজিটরি সেটি বানায়</a> তার মতোই: ${meaning('speech', 'bn')} মডেলটি <span class="latin" lang="en">Alpha Cephei</span>-এর <span class="latin" lang="en">Vosk small streaming</span> বাংলা মডেলের <span class="latin">0.60</span> সংস্করণের <span class="latin" lang="en">int8</span> রূপ।`,
        'দামটাই আসল কথা নয়। এই প্রকল্প কাল থেমে গেলেও একে বাঁচিয়ে রাখার সবকিছু আগে থেকেই আছে যে কারো হাতে, যিনি চান।',
      ],
    },
  ],
};
