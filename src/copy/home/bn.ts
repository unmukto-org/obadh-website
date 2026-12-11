import type { HomeContent } from '../types';
import { licenseName as lic } from '../../lib/licenses';

/*
  Terminology is settled in src/copy/GLOSSARY.bn.md.

  Written for someone who wants to type Bangla, not for someone who wants to
  read about an engine. Benefit first, one sentence under it, plain words,
  and no slogans past the hero.

  Fields the layout renders as plain text (button notes, platform lines, the
  box strings) take no markup, so Latin in them is left bare.
*/
export const home: HomeContent = {
  meta: {
    title: 'অবাধ: আইফোন, আইপ্যাড আর ম্যাকের ফ্রি বাংলা কিবোর্ড',
    description:
      'আইফোন, আইপ্যাড আর ম্যাকের জন্য ফ্রি, ওপেন সোর্স বাংলা কিবোর্ড। লিখতে লিখতে বানানের পরামর্শ, ভয়েস টাইপিং আর ইমোজি। কোনো বিজ্ঞাপন নেই।',
    ogTitle: 'অবাধ: আইফোন, আইপ্যাড আর ম্যাকের বাংলা কিবোর্ড',
    ogDescription:
      'লিখতে লিখতে বানানের পরামর্শ, ভয়েস টাইপিং আর ইমোজি। ফ্রি আর ওপেন সোর্স।',
    ogImage: 'default.png',
    ogImageAlt: 'ami banglay gan gai লেখাটির নিচে তা থেকে তৈরি বাংলা, আমি বাংলায় গান গাই',
  },

  hero: {
    headingLead: 'সব ডিভাইসের {badge}:',
    badgeWord: 'বাংলা',
    headingAccent: 'দ্রুত, নির্ভুল, আধুনিক।',
    lede: 'ফ্রি, ওপেন সোর্স বাংলা কিবোর্ড, লিখতে লিখতেই বানানের পরামর্শ দেয়।',
    cta: 'অবাধ ডাউনলোড করুন',
    // অ্যানিমেশনের বদলে যা পড়ে শোনানো হয়। রোমান অংশটুকু চিহ্নিত, নইলে বাংলা কণ্ঠ
    // ইংরেজি বর্ণগুলো বাংলা ধরে পড়ে।
    animationLabel:
      'রোমান বর্ণ লেখা হচ্ছে, আর এক অক্ষর করে বাংলা তৈরি হচ্ছে। শুরু হয় <span lang="en">amar sOnar bangla</span> দিয়ে, তাতে তৈরি হয় আমার সোনার বাংলা, তারপর একে একে অন্য লাইনগুলো আসে।',
  },

  values: [
    {
      id: 'voice',
      icon: 'voice',
      label: 'ভয়েস',
      heading: 'ভয়েস টাইপিং',
      body: 'বাংলায় বলুন, অবাধ লিখে দেবে। কথা চেনার কাজটা হয় আপনার ডিভাইসেই।',
    },
    {
      id: 'accurate',
      icon: 'accurate',
      label: 'বানান',
      heading: 'বানানের পরামর্শ',
      // Latin digits, per GLOSSARY.bn.md §3: this figure is checked against a
      // file, and the other four pages that print it print it this way. The
      // field is plain text, so the run stays bare.
      body: 'পরামর্শ আসে 845,461 বাংলা শব্দ থেকে, সঙ্গে মানুষ যেসব ইংরেজি শব্দ মিশিয়ে লেখে সেগুলোও।',
    },
    {
      id: 'native',
      icon: 'native',
      label: 'চেনা',
      heading: 'চেনা লেআউট, চেনা জেসচার',
      body: 'আপনার ডিভাইসের নিজের কিবোর্ডের লেআউট আর জেসচারই মেনে চলে।',
    },
    {
      id: 'free',
      icon: 'free',
      label: 'ফ্রি',
      heading: 'ফ্রি আর ওপেন সোর্স',
      body: 'বিজ্ঞাপন নেই, অ্যাকাউন্ট নেই, সাবস্ক্রিপশন নেই। যে কেউ কোড পড়তে বা তা কাজে লাগাতে পারেন।',
    },
  ],

  /*
    দেখার জিনিসগুলো এখানে, চারটি টালি, আঁকা একটি কিবোর্ড আর কি-গুলোর একটি ছক।
    প্রতিটি লাইন একটি বাক্য; দুই বাক্য লাগলে বুঝতে হবে টালিটাই ভুল।
  */
  bento: {
    label: 'লেখা',
    heading: 'আপনার বানান, নাহয় অবাধের পরামর্শ।',
    tiles: [
      {
        id: 'corrections',
        heading: 'যেটি চান, এক ট্যাপে',
        body: 'পরামর্শের সারিতে আপনার লেখা বানান থাকে, পাশে থাকে সংশোধন।',
      },
      {
        id: 'learns',
        heading: 'আপনার শব্দ শিখে নেয়',
        body: 'যেসব নাম, চলতি শব্দ আর ব্র্যান্ড লেখেন, ডিভাইসেই মনে রাখে।',
      },
      {
        id: 'emoji',
        heading: 'শব্দ থেকেই ইমোজি',
        body: 'আইফোন আর আইপ্যাডে শব্দ লিখলেই তার ইমোজি পরামর্শের সারিতে আসে।',
      },
      {
        id: 'offline',
        heading: 'ইন্টারনেট ছাড়াই চলে',
        body: 'লেখা, সংশোধন আর পরামর্শে কোনো সংযোগ লাগে না।',
      },
    ],
    phone: {
      line: 'সবার উপরে মানুস',
      typed: 'মানুস',
      fixed: 'মানুষ',
      label:
        'ফোনে কিবোর্ডটির একটি আঁকা ছবি। কি-গুলোর উপরে একটি সারিতে আপনার লেখা বানান আর তার পাশে সংশোধনটি দেখা যাচ্ছে, সংশোধনটি জ্বলজ্বল করছে।',
    },
    emoji: {
      roman: 'bhalObasa',
      bangla: 'ভালোবাসা',
      symbol: '❤️',
      label:
        'bhalObasa লেখার পর পরামর্শের সারি: তাতে তৈরি বাংলা ভালোবাসা, আর তার জায়গায় দেওয়া একটি লাল হৃদয়।',
    },
  },

  demo: {
    label: 'লিখে দেখুন',
    heading: 'কিছু একটা লিখে দেখুন।',
    boxLabel: 'এখানে লিখুন',
    noscript: 'বাক্সটি চলতে জাভাস্ক্রিপ্ট লাগে। পূর্ণ খেলাঘর আছে এখানে:',
  },

  platforms: {
    label: 'প্ল্যাটফর্ম',
    heading: 'আইফোন, আইপ্যাড আর ম্যাকে পাওয়া যাচ্ছে।',
    rows: [
      {
        name: 'আইফোন ও আইপ্যাড',
        state: 'shipping',
        stateLabel: 'পাওয়া যাচ্ছে',
        line: 'iOS ও iPadOS 18 বা তার পরে',
      },
      {
        name: 'ম্যাক',
        state: 'shipping',
        stateLabel: 'পাওয়া যাচ্ছে',
        line: 'macOS 15 বা তার পরে',
      },
      {
        name: 'অ্যান্ড্রয়েড',
        state: 'building',
        stateLabel: 'তৈরি হচ্ছে',
        line: '',
      },
      {
        name: 'লিনাক্স',
        state: 'building',
        stateLabel: 'পরিকল্পনায়',
        line: 'X11 ও Wayland',
      },
      {
        name: 'উইন্ডোজ',
        state: 'building',
        stateLabel: 'পরিকল্পনায়',
        line: '',
      },
      {
        name: 'ক্রোমওএস',
        state: 'building',
        stateLabel: 'পরিকল্পনায়',
        line: '',
      },
    ],
    link: 'কীভাবে ইনস্টল করবেন',
  },

  avro: {
    label: 'অভ্র থেকে',
    heading: 'চেনা ফোনেটিক স্কিম',
    body: ['অভ্র বাংলা টাইপ করাটাকে স্বাভাবিক করেছিল। অবাধ সেই ফোনেটিক স্কিমই মেনে চলে, তাই অভ্রতে যা শিখেছেন, এখানেও তা-ই চলে।'],
    link: 'অবাধ কোথা থেকে এল',
    markLabel:
      'অভ্রর লাইন, ভাষা হোক উন্মুক্ত, তাতে একটি শব্দ বসিয়ে অবাধেরটি: ভাষা হোক আরও উন্মুক্ত।',
  },

  open: {
    heading: 'ওপেন সোর্স',
    lede: `ইঞ্জিন ${lic('engine')}, আইফোন ও আইপ্যাডের অ্যাপ ${lic('ios')}, ম্যাকের অ্যাপ ${lic('macos')}।`,
    link: 'অবদান রাখুন',
  },
};
