import type { HomeContent } from '../types';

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
    cta: 'Get Obadh',
    tryIt: 'Try it in your browser',
    // Read out in place of the animation, so the two scripts have to be marked:
    // an unmarked Bangla run here is spoken by an English voice.
    animationLabel:
      'Roman letters being typed, composing Bangla a letter at a time. It opens on amar sOnar bangla, which composes <span lang="bn">আমার সোনার বাংলা</span>, then moves on to other lines.',
  },

  lead: {
    heading: 'A Bangla keyboard that fits right in',
   
    alt: 'Five Obadh keyboards side by side: the plain light one in front, and four themes around it in purple, sunset, red and blue.',
  },

  features: [
    {
      id: 'voice',
      shot: 'voice',
      heading: 'AI voice typing',
      alt: 'Obadh\u2019s voice screen writing চা খাবি বিকেলে? as it is spoken.',
    },
    {
      id: 'gifs',
      shot: 'gifs',
      heading: 'Bangla GIFs and stickers',
      alt: 'Obadh\u2019s GIF and sticker search, showing results for Bangla searches above the keyboard.',
    },
    {
      id: 'swipe',
      shot: 'swipe',
      heading: 'Swipe typing',
      alt: 'A swipe trail across the keys, with দেখা in the suggestion bar.',
    },
    {
      id: 'spelling',
      shot: 'spell',
      heading: 'Spelling suggestions',
      alt: 'The suggestion bar after মানুস: the word as typed, and মানুষ highlighted beside it.',
    },
    {
      id: 'emoji',
      shot: 'emoji',
      heading: 'Emoji suggestions as you type',
      alt: 'A red keyboard after typing শুভ, with three emoji in the suggestion bar.',
    },
    {
      id: 'photo',
      shot: 'photo',
      heading: 'Customize to your style',
      alt: 'A keyboard made from a photo of a kadam flower, with dark green keys.',
    },
  ],

  avro: {
   
    link: 'Where Obadh comes from',
    markLabel:
      'Avro\u2019s line, <span lang="bn">ভাষা হোক উন্মুক্ত</span>, with one word typed into it to make Obadh\u2019s: <span lang="bn">ভাষা হোক আরও উন্মুক্ত</span>.',
  },

  get: {
    heading: 'Free, with no ads and no account.',
    ios: { name: 'iPhone and iPad', line: 'iOS and iPadOS 18 or later' },
    mac: { name: 'Mac', line: 'macOS 15 or later', cta: 'Download for Mac' },
    later: 'Android is on its way.',
  },
};
