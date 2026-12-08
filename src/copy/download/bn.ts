import type { DownloadContent } from '../types';
import { licenseName as lic } from '../../lib/licenses';
import { LINKS, SITE } from '../../config';

/*
  ইংরেজি পাতার মতোই: শুধু তালিকা। প্ল্যাটফর্ম বেছে নেওয়ার কাজটুকু এখানে,
  আর হোম পেজের বোতামটি নিজেই বুঝে নেয় পাঠক কোন যন্ত্রে আছেন।
*/
export const download: DownloadContent = {
  meta: {
    title: 'অবাধ ডাউনলোড করুন: আইফোন, আইপ্যাড আর ম্যাকের ফ্রি বাংলা কিবোর্ড',
    description:
      'আইফোন, আইপ্যাড আর ম্যাকের জন্য ফ্রি অবাধ বাংলা কিবোর্ড, আর প্রতিটিতে সেটি চালু করার ধাপ।',
    ogTitle: 'অবাধ ডাউনলোড করুন',
    ogDescription:
      'আইফোন, আইপ্যাড আর ম্যাকের ফ্রি বাংলা কিবোর্ড, আর প্রতিটিতে চালু করার ধাপ।',
    ogImage: 'download.png',
    ogImageAlt: 'obadhe bangla likhun রোমান লেখাটির নিচে তার বাংলা, অবাধে বাংলা লিখুন',
  },

  eyebrow: 'ডাউনলোড',
  heading: 'অবাধ ডাউনলোড করুন',
  standfirst: 'আইফোন, আইপ্যাড আর ম্যাকে ফ্রি।',

  releasesHeading: 'এখনই পাওয়া যাচ্ছে',

  releases: [
    {
      id: 'ios',
      name: 'আইফোন ও আইপ্যাড',
      requirement: `আইওএস ও আইপ্যাডওএস ${SITE.minOS.ios} বা তার পরের সংস্করণ`,
      action: { label: 'অ্যাপ স্টোর থেকে ডাউনলোড করুন', href: LINKS.appStore },
      facts: ['ফ্রি, অ্যাকাউন্ট লাগে না', 'যেকোনো অ্যাপে', 'ইন্টারনেট ছাড়াই চলে'],
    },
    {
      id: 'macos',
      name: 'ম্যাক',
      requirement: `ম্যাকওএস ${SITE.minOS.macos} বা তার পরের সংস্করণ, অ্যাপল সিলিকন ও ইন্টেল`,
      action: {
        label: 'ম্যাকের জন্য ডাউনলোড করুন',
        note: `সংস্করণ ${SITE.versions.macos}`,
        href: LINKS.macDmg,
      },
      altAction: { label: 'সব সংস্করণ', href: LINKS.macReleases },
      facts: ['সাইনড ও নোটারাইজড', 'সিস্টেমের ইনপুট সোর্স', 'ভয়েস টাইপিং সহ'],
    },
  ],

  setup: {
    heading: 'চালু করা',
    lede: 'আইফোন আর আইপ্যাডে নতুন কিবোর্ড সেটিংস থেকে চালু করতে হয়। ম্যাকে ইনস্টলার নিজেই চালু করে।',
    ios: {
      heading: 'আইফোন ও আইপ্যাড',
      steps: [
        'অবাধ ইনস্টল করে একবার খুলুন।',
        'Settings › Apps › Obadh › Keyboards, সেখানে অবাধ চালু করুন।',
        'ভয়েস টাইপিং, জিআইএফ ও স্টিকার, শব্দ আর হ্যাপটিকের জন্য Allow Full Access-ও চালু করুন। <a href="/bn/faq/#full-access">ফুল অ্যাক্সেসে কী চালু হয়</a>।',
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
    after:
      '<code>ami banglay likhchi</code> লিখলে আসার কথা <span lang="bn">আমি বাংলায় লিখছি</span>। কোনো অক্ষর অন্যরকম এলে <a href="/bn/guide/">লেখার নিয়মের পাতায়</a> পুরো স্কিমটি আছে।',
  },

  soon: {
    heading: 'এখনো হয়নি',
    lede: 'অ্যান্ড্রয়েডের সংস্করণ তৈরি হচ্ছে। বাকিগুলো এখনো শুরু হয়নি; প্রতিটির জন্য তার নিজের ফ্রেমওয়ার্কে ইনপুট মেথড লিখতে হয়।',
    rows: [
      { name: 'অ্যান্ড্রয়েড', state: 'building', stateLabel: 'তৈরি হচ্ছে', line: 'কিবোর্ড অ্যাপ, obadh-android-এ' },
      { name: 'লিনাক্স', state: 'building', stateLabel: 'পরিকল্পনায়', line: 'আইবাস ও এফসিআইটিএক্স৫, এক্স১১ ও ওয়েল্যান্ড' },
      { name: 'উইন্ডোজ', state: 'building', stateLabel: 'পরিকল্পনায়', line: 'একটি টেক্সট সার্ভিসেস ফ্রেমওয়ার্ক প্রোভাইডার' },
      { name: 'ক্রোমওএস', state: 'building', stateLabel: 'পরিকল্পনায়', line: 'ব্রাউজার এক্সটেনশনের ইনপুট মেথড' },
    ],
    action: { label: 'কোথা থেকে শুরু', href: '/contribute/' },
  },

  source: {
    heading: 'নিজে বিল্ড করুন',
    lede: `ইঞ্জিন ${lic('engine')}, আইফোন ও আইপ্যাডের অ্যাপ ${lic('ios')} আর ম্যাকের অ্যাপ ${lic('macos')} লাইসেন্সে। প্রতিটি রিপোজিটরি আলাদাভাবেই বিল্ড হয়।`,
    repos: [
      { repo: 'engine', name: 'obadh_engine', body: 'রাস্টে লেখা ইঞ্জিন, সঙ্গে কমান্ড-লাইন টুল।' },
      { repo: 'ios', name: 'obadh-ios', body: 'আইফোন ও আইপ্যাডের কিবোর্ড।' },
      { repo: 'macos', name: 'obadh-macos', body: 'ম্যাকের ইনপুট মেথড।' },
    ],
  },
};
