import type { HomeContent } from '../types';
import { licenseName as lic } from '../../lib/licenses';

/*
  Written for someone who wants to type Bangla, not for someone who wants to
  read about a Rust engine. Benefit first, one sentence under it, plain words.
  The engine, the C ABI and the architecture are on /about/, where a person who
  came looking for them will find them.

  No slogans past the hero. Every other heading says what you get.
*/
export const home: HomeContent = {
  meta: {
    title: 'Obadh: Free Bangla Keyboard for iPhone, iPad and Mac',
    description:
      'A free, open-source Bangla (Bengali) keyboard for iPhone, iPad and Mac, with phonetic typing, spelling suggestions and voice typing. No ads.',
    ogTitle: 'Obadh, a Bangla keyboard for iPhone, iPad and Mac',
    ogDescription:
      'Spelling suggestions as you type, voice typing and emoji. Free and open source.',
    ogImage: 'default.png',
    ogImageAlt:
      'The Roman string ami banglay gan gai above the Bangla it composes, আমি বাংলায় গান গাই',
  },

  hero: {
    headingLead: '{badge} for every device:',
    badgeWord: 'বাংলা',
    headingAccent: 'fast, accurate, modern',
    lede: 'A free, open-source Bangla keyboard with spelling suggestions as you type.',
    cta: 'Get Obadh',
    // Read out in place of the animation, so the two scripts have to be marked:
    // an unmarked Bangla run here is spoken by an English voice.
    animationLabel:
      'Roman letters being typed, composing Bangla a letter at a time. It opens on amar sOnar bangla, which composes <span lang="bn">আমার সোনার বাংলা</span>, then moves on to other lines.',
  },

  values: [
    {
      id: 'voice',
      icon: 'voice',
      label: 'Voice',
      heading: 'Voice typing',
      body: 'Speak Bangla and Obadh writes it down. Speech is recognized on your device.',
    },
    {
      id: 'accurate',
      icon: 'accurate',
      label: 'Spelling',
      heading: 'Spelling suggestions',
      body: 'Suggestions come from 845,461 Bangla words, and the English ones people mix in.',
    },
    {
      id: 'native',
      icon: 'native',
      label: 'Familiar',
      heading: 'Keys and gestures you know',
      body: 'Obadh follows the layout and gestures of your device’s own keyboard.',
    },
    {
      id: 'free',
      icon: 'free',
      label: 'Free',
      heading: 'Free and open source',
      body: 'No ads, no account and no subscription. Anyone can read the code or build on it.',
    },
  ],

  /*
    The visual block. Four tiles, a drawn keyboard and a grid of keys, the
    things that are easier to look at than to read about. Each line here is one
    sentence, and if a tile needs two it is the wrong tile.
  */
  bento: {
    label: 'Typing',
    heading: 'Your spelling, or the one Obadh suggests.',
    tiles: [
      {
        id: 'corrections',
        heading: 'One tap either way',
        body: 'The suggestion bar shows what you typed, with the correction beside it.',
      },
      {
        id: 'learns',
        heading: 'It learns your words',
        body: 'Names, slang and brands you use are remembered on your device.',
      },
      {
        id: 'emoji',
        heading: 'Emoji from the word',
        body: 'On iPhone and iPad, type a word and its emoji appears in the suggestion bar.',
      },
      {
        id: 'offline',
        heading: 'Works offline',
        body: 'Typing, corrections and suggestions need no connection.',
      },
    ],
    phone: {
      line: 'সবার উপরে মানুস',
      typed: 'মানুস',
      fixed: 'মানুষ',
      label:
        'A drawing of the keyboard on a phone. Above the keys, the suggestion bar offers the spelling typed and the correction beside it, with the correction highlighted.',
    },
    emoji: {
      roman: 'bhalObasa',
      bangla: 'ভালোবাসা',
      symbol: '❤️',
      label:
        'The suggestion bar after typing bhalObasa: the Bangla it composed, ভালোবাসা, and a red heart offered in its place.',
    },
  },

  demo: {
    label: 'Try it',
    heading: 'Type something and see.',
    boxLabel: 'Type here',
    noscript: 'The box needs JavaScript. There is a full playground at',
  },

  platforms: {
    label: 'Platforms',
    heading: 'Available on iPhone, iPad and Mac.',
    rows: [
      {
        name: 'iPhone and iPad',
        state: 'shipping',
        stateLabel: 'Available',
        line: 'iOS and iPadOS 18 or later',
      },
      {
        name: 'Mac',
        state: 'shipping',
        stateLabel: 'Available',
        line: 'macOS 15 or later',
      },
      {
        name: 'Android',
        state: 'building',
        stateLabel: 'In development',
        line: '',
      },
      {
        name: 'Linux',
        state: 'building',
        stateLabel: 'Planned',
        line: 'X11 and Wayland',
      },
      { name: 'Windows', state: 'building', stateLabel: 'Planned', line: '' },
      { name: 'ChromeOS', state: 'building', stateLabel: 'Planned', line: '' },
    ],
    link: 'How to install it',
  },

  avro: {
    label: 'From Avro',
    heading: 'The phonetic scheme you know',
    // One line. The mark above it is the tribute; a paragraph explaining the
    // mark would be a caption, and a caption here means the mark failed.
    body: ['Avro made typing Bangla ordinary. Obadh follows its phonetic scheme, so what you learned there works here.'],
    link: 'Where Obadh came from',
    markLabel:
      'Avro\u2019s line, <span lang="bn">ভাষা হোক উন্মুক্ত</span>, with one word written into it to make Obadh\u2019s: <span lang="bn">ভাষা হোক আরও উন্মুক্ত</span>.',
  },

  open: {
    heading: 'Open source',
    lede: `Engine ${lic('engine')}, iPhone and iPad app ${lic('ios')}, Mac app ${lic('macos')}.`,
    link: 'Contribute',
  },
};
