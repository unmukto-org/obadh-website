import type { DownloadContent } from '../types';
import { licenseName as lic } from '../../lib/licenses';
import { LINKS, SITE } from '../../config';

/*
  ইংরেজি পাতার মতোই: শুধু তালিকা। প্ল্যাটফর্ম বেছে নেওয়ার কাজটুকু এখানে,
  আর হোম পেজের বোতামটি নিজেই বুঝে নেয় পাঠক কোন যন্ত্রে আছেন।
*/
export const download: DownloadContent = {
  meta: {
    title: 'অবাধ নামান: আইফোন, আইপ্যাড, ম্যাক আর অ্যান্ড্রয়েডের ফ্রি বাংলা কিবোর্ড',
    description:
      'আইফোন, আইপ্যাড, ম্যাক আর অ্যান্ড্রয়েডের জন্য ফ্রি অবাধ বাংলা কিবোর্ড। অ্যাকাউন্ট লাগে না, সব অ্যাপে চলে, আর আপনার লেখা যন্ত্রের বাইরে যায় না।',
    ogTitle: 'অবাধ নামান',
    ogDescription:
      'আইফোন, আইপ্যাড, ম্যাক আর অ্যান্ড্রয়েডে ফ্রি বাংলা লেখা। প্রতিটি প্ল্যাটফর্মের পাশে একটি বোতাম, আর আপনার লেখা কোথাও যায় না।',
    ogImage: 'download.png',
    ogImageAlt: 'obadhe bangla likhun রোমান লেখাটির নিচে তার বাংলা, অবাধে বাংলা লিখুন',
  },

  eyebrow: 'ডাউনলোড',
  heading: 'অবাধ নিন',
  standfirst: 'যেসব প্ল্যাটফর্মে পৌঁছেছে, সবগুলোতেই ফ্রি। নিজেরটি বেছে নিন।',

  releasesHeading: 'এখনই পাওয়া যাচ্ছে',

  releases: [
    {
      id: 'ios',
      name: 'আইফোন ও আইপ্যাড',
      requirement: `আইওএস ও আইপ্যাডওএস ${SITE.minOS.ios} বা তার পরের সংস্করণ`,
      action: { label: 'অ্যাপ স্টোর থেকে নিন', href: LINKS.appStore },
      facts: ['ফ্রি, অ্যাকাউন্ট লাগে না', 'যেকোনো অ্যাপে', 'লেখা যন্ত্রেই থাকে'],
    },
    {
      id: 'macos',
      name: 'ম্যাক',
      requirement: `ম্যাকওএস ${SITE.minOS.macos} বা তার পরের সংস্করণ, অ্যাপল সিলিকন ও ইন্টেল`,
      action: {
        label: 'ম্যাকের জন্য নামান',
        note: `সংস্করণ ${SITE.versions.macos}`,
        href: LINKS.macDmg,
      },
      altAction: { label: 'সব সংস্করণ', href: LINKS.macReleases },
      facts: ['সাইনড ও নোটারাইজড', 'সিস্টেমের ইনপুট সোর্স', 'লেখা যন্ত্রেই থাকে'],
    },
    {
      id: 'android',
      name: 'অ্যান্ড্রয়েড',
      requirement: `অ্যান্ড্রয়েড ${SITE.minOS.android} বা তার পরের সংস্করণ, 64-বিট ARM ডিভাইসে`,
      action: {
        label: 'গিটহাব থেকে নামান',
        note: `সংস্করণ ${SITE.versions.android}। গুগল প্লের সংস্করণ তৈরি হচ্ছে।`,
        href: LINKS.androidReleases,
      },
      facts: ['ফ্রি, অ্যাকাউন্ট লাগে না', 'সিস্টেমের কিবোর্ড', 'লেখা যন্ত্রেই থাকে'],
    },
  ],

  setup: {
    heading: 'চালু করা',
    lede: 'আইফোন, আইপ্যাড আর অ্যান্ড্রয়েডে নতুন কিবোর্ড সেটিংস থেকে চালু করতে হয়। ম্যাকে ইনস্টলার নিজেই চালু করে।',
    ios: {
      heading: 'আইফোন ও আইপ্যাড',
      steps: [
        'অবাধ ইনস্টল করে একবার খুলুন।',
        'Settings › Obadh › Keyboards, সেখানে অবাধ চালু করুন।',
        'একই পর্দায় Allow Full Access চালু করুন। <a href="/bn/faq/#full-access">এতে কী বদলায়</a> তা ছোট তালিকা।',
        'যেকোনো অ্যাপে গ্লোব বোতাম চেপে ধরে অবাধ বেছে নিন।',
      ],
    },
    macos: {
      heading: 'ম্যাক',
      steps: [
        '<span class="latin" lang="en">Obadh.dmg</span> খুলে <span class="latin" lang="en">Install Obadh</span>-এ দুবার ক্লিক করুন।',
        '<span class="latin" lang="en">Get Started</span>, তারপর <span class="latin" lang="en">Add Obadh</span>-এ ক্লিক করে পাসওয়ার্ড দিন।',
        'ম্যাকওএস বাংলা (অবাধ) চালু করার অনুমতি চাইলে <span class="latin" lang="en">Allow</span>-এ ক্লিক করুন।',
        'গ্লোব বোতাম বা <span class="latin" lang="en">Control-Space</span> চেপে অবাধে যান।',
      ],
    },
    android: {
      heading: 'অ্যান্ড্রয়েড',
      steps: [
        'সবশেষ রিলিজ থেকে <span class="latin" lang="en">APK</span> নামিয়ে খুলুন। অ্যান্ড্রয়েড অনুমতি চাইলে আপনার ব্রাউজার বা ফাইল ম্যানেজারকে ইনস্টল করতে দিন।',
        'অবাধ খুলে <span class="latin" lang="en">Open keyboard settings</span>-এ ট্যাপ করুন, তারপর অবাধ চালু করুন।',
        'অবাধে ফিরে <span class="latin" lang="en">Choose keyboard</span>-এ ট্যাপ করে অবাধ বেছে নিন।',
        'লেখার ঘর আছে এমন যেকোনো অ্যাপ খুলে লিখতে শুরু করুন।',
      ],
    },
    after:
      '<code>ami banglay likhchi</code> লিখলে আসার কথা <span lang="bn">আমি বাংলায় লিখছি</span>। কোনো অক্ষর অন্যরকম এলে <a href="/bn/guide/">লেখার নিয়মের পাতায়</a> পুরো স্কিমটি আছে।',
  },

  soon: {
    heading: 'এখনো হয়নি',
    lede: 'এগুলোর কোনোটিই শুরু হয়নি। প্রতিটির জন্য আলাদা ফ্রেমওয়ার্কে ইনপুট মেথড লিখতে হয়, আর যেকোনো একটি আপনারও হতে পারে।',
    rows: [
      { name: 'লিনাক্স', state: 'building', stateLabel: 'পরিকল্পনায়', line: 'আইবাস ও এফসিআইটিএক্স৫, এক্স১১ ও ওয়েল্যান্ড' },
      { name: 'উইন্ডোজ', state: 'building', stateLabel: 'পরিকল্পনায়', line: 'একটি টেক্সট সার্ভিসেস ফ্রেমওয়ার্ক প্রোভাইডার' },
      { name: 'ক্রোমওএস', state: 'building', stateLabel: 'পরিকল্পনায়', line: 'ব্রাউজার এক্সটেনশনের ইনপুট মেথড' },
    ],
    action: { label: 'কোথা থেকে শুরু', href: '/contribute/' },
  },

  source: {
    heading: 'নিজে বিল্ড করুন',
    lede: `ইঞ্জিন ${lic('engine')}, আইফোন ও আইপ্যাডের অ্যাপ ${lic('ios')} আর ম্যাকের অ্যাপ ${lic('macos')} লাইসেন্সে। অ্যান্ড্রয়েডের অ্যাপ ${lic('android')} লাইসেন্সে, কারণ সেটি হেলিবোর্ড কিবোর্ডের উপরে বানানো। প্রতিটি রিপোজিটরি আলাদাভাবেই বিল্ড হয়।`,
    repos: [
      { repo: 'engine', name: 'obadh_engine', body: 'রাস্টে লেখা ইঞ্জিন, সঙ্গে কমান্ড-লাইন টুল।' },
      { repo: 'ios', name: 'obadh-ios', body: 'আইফোন ও আইপ্যাডের কিবোর্ড।' },
      { repo: 'macos', name: 'obadh-macos', body: 'ম্যাকের ইনপুট মেথড।' },
      { repo: 'android', name: 'obadh-android', body: 'অ্যান্ড্রয়েডের কিবোর্ড।' },
    ],
  },
};
