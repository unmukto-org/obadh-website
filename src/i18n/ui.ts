import { SITE, type Locale } from '../config';
import { licenseName as lic } from '../lib/licenses';

/**
 * Strings that appear on more than one page. Page content lives in
 * src/copy/<locale>/.
 *
 * The Bangla side is written as Bangla, not translated from the English line
 * beside it. Where the two differ in shape, the Bangla is right.
 */
export interface UIStrings {
  skipToContent: string;
  nav: { download: string; guide: string; developers: string; about: string; faq: string; contribute: string };
  navMenu: string;
  getObadh: string;
  /**
   * The download button renames itself to the device in front of the reader.
   * `getObadh` is what anyone we cannot place (or cannot ship to) still sees.
   */
  getFor: { mac: string; iphone: string; ipad: string; android: string };
  /**
   * The hero button on a planned platform, in the same word the platform rows
   * use. `{platform}` is filled in.
   */
  plannedFor: string;
  /** Names for that slot, so the button can say which platform it means. */
  platformNames: {
    windows: string;
    linux: string;
    chromeos: string;
  };
  /** The hero button on a device nobody has planned for. */
  notForDevice: string;
  languageLabel: string;
  otherLanguage: string;
  ogImageAlt: string;
  footer: {
    source: string;
    pages: string;
    playground: string;
    discord: string;
    privacy: string;
    licenseLine: string;
    staticNote: string;
  };
  placeholderNote: string;
  /**
   * Community and source, in the header and the footer. The repositories are
   * grouped by what they are rather than listed by name, so someone looking
   * for the keyboard does not have to know it is called obadh-ios.
   */
  community: {
    heading: string;
    discord: string;
    discordLabel: string;
    github: string;
    githubLabel: string;
    reposTitle: string;
    groups: { engine: string; apps: string; data: string };
    repos: {
      engine: string;
      ios: string;
      macos: string;
      android: string;
      autocorrectData: string;
      autosuggestData: string;
      speech: string;
    };
  };
  /**
   * The typing box appears twice: in the hero and on the guide. Both run the
   * deterministic core and nothing else, and these strings are shared so that
   * neither can drift into claiming the other's behavior.
   */
  typingBox: {
    label: string;
    noscript: string;
  };
  notFound: { eyebrow: string; title: string; body: string; back: string };
}

export const ui: Record<Locale, UIStrings> = {
  en: {
    skipToContent: 'Skip to content',
    nav: {
      download: 'Download',
      guide: 'Writing guide',
      developers: 'Developers',
      about: 'About',
      faq: 'FAQ',
      contribute: 'Contribute',
    },
    navMenu: 'Menu',
    getObadh: 'Get Obadh',
    getFor: {
      mac: 'Download for Mac',
      iphone: 'Download for iPhone',
      ipad: 'Download for iPad',
      android: 'Download for Android',
    },
    plannedFor: 'Planned for {platform}',
    platformNames: {
      windows: 'Windows',
      linux: 'Linux',
      chromeos: 'ChromeOS',
    },
    notForDevice: 'Not available for your device',
    languageLabel: 'Language',
    otherLanguage: 'বাংলা',
    ogImageAlt:
      'The Roman string ami banglay gan gai above the Bangla it composes, আমি বাংলায় গান গাই',
    footer: {
      source: 'Source',
      pages: 'Pages',
      playground: 'Engine playground',
      discord: 'Discord',
      privacy: 'Privacy',
      licenseLine: `Engine ${SITE.versions.engine} (${lic('engine')}), iPhone and iPad app ${SITE.versions.ios} (${lic('ios')}), Mac app ${SITE.versions.macos} (${lic('macos')}), Android app ${SITE.versions.android} (${lic('android')}). Built by Unmukto.`,
      staticNote: 'This site is static. No analytics, no cookies.',
    },
    placeholderNote: 'Not live yet',
    community: {
      heading: 'Community',
      discord: 'Discord',
      discordLabel: 'Ask on the Obadh Discord',
      github: 'GitHub',
      githubLabel: 'Obadh source code on GitHub',
      reposTitle: 'Source code',
      groups: { engine: 'Engine', apps: 'Apps', data: 'Data and models' },
      repos: {
        engine: 'Transliteration, correction and suggestion, in Rust',
        ios: 'The iPhone and iPad keyboard',
        macos: 'The Mac input method',
        android: 'The Android keyboard',
        autocorrectData: 'The correction lexicon and how it is built',
        autosuggestData: 'The next-word corpus and model',
        speech: 'The voice typing model and how it is built',
      },
    },
    typingBox: {
      label: 'Type in Roman letters',
      noscript: 'The typing box needs JavaScript. The engine also runs as a full playground at',
    },
    // Kept in step with src/pages/404.astro, which carries its own copy today.
    notFound: {
      eyebrow: '404',
      title: 'There is no page at this address',
      body: 'The link may be old, or the address may have picked up a character on the way. Every page on this site is linked from the header and the footer.',
      back: 'Back to the home page',
    },
  },

  // Terminology is settled in src/copy/GLOSSARY.bn.md.
  //
  // The nav labels depart from the provisional list in copy-shared.md §3, which
  // was marked as waiting for a Bangla writer. সম্পর্কে and প্রশ্ন are not labels
  // a Bangla speaker would put on a menu; পরিচিতি and প্রশ্ন-উত্তর are. Each one
  // is also the eyebrow of the page it points at, which §3 requires.
  bn: {
    skipToContent: 'মূল লেখায় যান',
    nav: {
      download: 'ডাউনলোড',
      guide: 'লেখার নিয়ম',
      developers: 'ডেভেলপার',
      about: 'পরিচিতি',
      faq: 'প্রশ্ন-উত্তর',
      contribute: 'অবদান',
    },
    navMenu: 'মেনু',
    getObadh: 'অবাধ নিন',
    getFor: {
      mac: 'ম্যাকের জন্য ডাউনলোড',
      iphone: 'আইফোনের জন্য ডাউনলোড',
      ipad: 'আইপ্যাডের জন্য ডাউনলোড',
      android: 'অ্যান্ড্রয়েডের জন্য ডাউনলোড',
    },
    plannedFor: '{platform}-এর জন্য পরিকল্পনায়',
    platformNames: {
      windows: 'উইন্ডোজ',
      linux: 'লিনাক্স',
      chromeos: 'ক্রোমওএস',
    },
    notForDevice: 'আপনার ডিভাইসের জন্য এখনো নেই',
    // Translated rather than left in English: আলো and আঁধার are the words the
    // home page already uses for the two modes it measures the keyboard in.
    // সিস্টেম, not অটো, because the option means "whatever the system is set to"
    // and সিস্টেম is the word the rest of the Bangla copy uses for that.
    languageLabel: 'ভাষা',
    otherLanguage: 'English',
    ogImageAlt: 'ami banglay gan gai লেখাটির নিচে তা থেকে তৈরি বাংলা, আমি বাংলায় গান গাই',
    footer: {
      source: 'সোর্স কোড',
      pages: 'পাতা',
      playground: 'ইঞ্জিন খেলাঘর',
      discord: 'ডিসকর্ড',
      privacy: 'গোপনীয়তা',
      // Latin digits: a version is a string someone compares against a repo tag,
      // and every other page prints these two the same way. This line is rendered
      // as plain text, so the figures cannot take their usual span.
      licenseLine: `ইঞ্জিন ${SITE.versions.engine} (${lic('engine')}), আইফোন ও আইপ্যাডের অ্যাপ ${SITE.versions.ios} (${lic('ios')}), ম্যাক অ্যাপ ${SITE.versions.macos} (${lic('macos')}), অ্যান্ড্রয়েড অ্যাপ ${SITE.versions.android} (${lic('android')})। বানিয়েছে উন্মুক্ত।`,
      staticNote: 'এই সাইটটি স্ট্যাটিক। কোনো অ্যানালিটিকস নেই, কুকি নেই।',
    },
    placeholderNote: 'এখনো চালু হয়নি',
    community: {
      heading: 'কমিউনিটি',
      discord: 'ডিসকর্ড',
      discordLabel: 'অবাধের ডিসকর্ডে জিজ্ঞেস করুন',
      github: 'গিটহাব',
      githubLabel: 'গিটহাবে অবাধের সোর্স কোড',
      reposTitle: 'সোর্স কোড',
      groups: { engine: 'ইঞ্জিন', apps: 'অ্যাপ', data: 'ডেটা ও মডেল' },
      repos: {
        engine: 'লিপ্যন্তর, সংশোধন আর পরামর্শ, রাস্টে লেখা',
        ios: 'আইফোন ও আইপ্যাডের কিবোর্ড',
        macos: 'ম্যাকের ইনপুট মেথড',
        android: 'অ্যান্ড্রয়েডের কিবোর্ড',
        autocorrectData: 'সংশোধনের শব্দভাণ্ডার, আর তা যেভাবে তৈরি হয়',
        autosuggestData: 'পরের শব্দের কর্পাস আর মডেল',
        speech: 'ভয়েস টাইপিংয়ের মডেল, আর তা যেভাবে তৈরি হয়',
      },
    },
    typingBox: {
      label: 'ইংরেজি বর্ণে লিখুন',
      noscript: 'এই বাক্সটি চলতে জাভাস্ক্রিপ্ট লাগে। ইঞ্জিনের পূর্ণ খেলাঘর আছে এখানে:',
    },
    // src/pages/404.astro carries its own bilingual copy today and reads none of
    // this. When it is wired up here, note that the Bangla title below is the
    // same sentence the transformation row on that page composes: show one or
    // the other, never both.
    notFound: {
      eyebrow: '৪০৪',
      title: 'এই ঠিকানায় কোনো পাতা নেই',
      body: 'লিংকটি পুরোনো হতে পারে, কিংবা ঠিকানায় বাড়তি একটা অক্ষর ঢুকে গেছে। এই সাইটের প্রতিটি পাতার লিংক আছে উপরে আর নিচে, দুই জায়গাতেই।',
      back: 'প্রথম পাতায় ফিরুন',
    },
  },
};
