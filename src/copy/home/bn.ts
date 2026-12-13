import type { HomeContent } from '../types';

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
    cta: 'অবাধ ডাউনলোড করুন',
    tryIt: 'ব্রাউজারেই লিখে দেখুন',
    // অ্যানিমেশনের বদলে যা পড়ে শোনানো হয়। রোমান অংশটুকু চিহ্নিত, নইলে বাংলা কণ্ঠ
    // ইংরেজি বর্ণগুলো বাংলা ধরে পড়ে।
    animationLabel:
      'রোমান বর্ণ লেখা হচ্ছে, আর এক অক্ষর করে বাংলা তৈরি হচ্ছে। শুরু হয় <span lang="en">amar sOnar bangla</span> দিয়ে, তাতে তৈরি হয় আমার সোনার বাংলা, তারপর একে একে অন্য লাইনগুলো আসে।',
  },

  lead: {
    heading: 'যেকোনো জায়গায় মানিয়ে যায় এমন বাংলা কিবোর্ড',
   
    alt: 'পাঁচটি অবাধ কিবোর্ড পাশাপাশি: সামনে সাদা সাধারণটি, চারপাশে বেগুনি, সূর্যাস্ত, লাল আর নীল থিম।',
  },

  features: [
    { id: 'voice', shot: 'voice', heading: 'এআই ভয়েস টাইপিং', alt: 'অবাধের ভয়েস স্ক্রিন, বলার সাথে সাথে লিখছে: চা খাবি বিকেলে?' },
    { id: 'gifs', shot: 'gifs', heading: 'বাংলা জিআইএফ আর স্টিকার', alt: 'বাংলায় লিখে জিআইএফ আর স্টিকার খোঁজা, কিবোর্ডের ওপরে ফলাফল।' },
    { id: 'swipe', shot: 'swipe', heading: 'সোয়াইপ টাইপিং', alt: 'কি-এর ওপর দিয়ে সোয়াইপের দাগ, সাজেশন বারে দেখা।' },
    { id: 'spelling', shot: 'spell', heading: 'বানানের সাজেশন', alt: 'মানুস লেখার পর সাজেশন বার: লেখা শব্দটি, আর পাশে মানুষ।' },
    { id: 'emoji', shot: 'emoji', heading: 'লিখতে লিখতেই ইমোজি সাজেশন', alt: 'শুভ লেখার পর লাল কিবোর্ডের সাজেশন বারে তিনটি ইমোজি।' },
    { id: 'photo', shot: 'photo', heading: 'নিজের স্টাইলে সাজিয়ে নিন', alt: 'কদম ফুলের ছবি দিয়ে বানানো কিবোর্ড, গাঢ় সবুজ কি।' },
  ],

  avro: {
   
    link: 'অবাধ কোথা থেকে এলো',
    markLabel:
      'অভ্রর লাইন, ভাষা হোক উন্মুক্ত, তাতে একটি শব্দ যোগ করে অবাধের লাইন: ভাষা হোক আরও উন্মুক্ত।',
  },

  get: {
    heading: 'ফ্রি। কোনো বিজ্ঞাপন নেই, অ্যাকাউন্টও লাগে না।',
    ios: { name: 'আইফোন ও আইপ্যাড', line: 'iOS ও iPadOS ১৮ বা তার পরের সংস্করণ' },
    mac: { name: 'ম্যাক', line: 'macOS ১৫ বা তার পরের সংস্করণ', cta: 'ম্যাকের জন্য ডাউনলোড' },
    later: 'অ্যান্ড্রয়েড আসছে।',
  },
};
