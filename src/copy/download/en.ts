import type { DownloadContent } from '../types';
import { LINKS, SITE } from '../../config';

/*
  The list, and nothing else.

  This page does not route by platform and does not argue for the keyboard.
  Someone arriving here is either choosing, downloading for a device that is
  not in their hand, or checking whether their platform is on the list. All
  three want the same thing: every platform visible at once, with the button
  next to it.

  The hero button on the home page does the routing. Everything that is
  background, how the engine is built, what Full Access changes, the history
  of the scheme, lives on /about/, /faq/ and /privacy/ and is linked, never
  repeated.

  Four anchors are a contract, linked from other pages: macos, ios,
  turning-it-on, other-platforms, build-from-source.
*/
export const download: DownloadContent = {
  meta: {
    title: 'Download Obadh: Bangla keyboard for iPhone, iPad and Mac',
    description:
      'Install the Obadh Bangla keyboard on iPhone, iPad or Mac. Free phonetic typing, offline corrections and setup instructions for each device.',
    ogTitle: 'Download Obadh',
    ogDescription:
      'Free Bangla typing on iPhone, iPad and Mac. One button per platform, and nothing you type leaves the device.',
    ogImage: 'download.png',
    ogImageAlt:
      'The Roman string obadhe bangla likhun above the Bangla it composes, অবাধে বাংলা লিখুন',
  },

  eyebrow: 'Download',
  heading: 'Get Obadh',
  standfirst: 'Every platform Obadh has reached, and what each one needs to run it.',

  releasesHeading: 'Available now',

  releases: [
    {
      id: 'ios',
      name: 'iPhone & iPad',
      requirement: `iOS and iPadOS ${SITE.minOS.ios} or later`,
      action: { label: 'Get it on the App Store', href: LINKS.appStore },
      altAction: { label: 'iPhone & iPad guide', href: '/bangla-keyboard-for-iphone-ipad/' },
      facts: ['Free, no account', 'A system keyboard extension', 'Nothing leaves the device'],
    },
    {
      id: 'macos',
      name: 'Mac',
      requirement: `macOS ${SITE.minOS.macos} or later, Apple silicon and Intel`,
      action: { label: 'Download for Mac', note: `Version ${SITE.versions.macos}`, href: LINKS.macDmg },
      altAction: { label: 'All releases', href: LINKS.macReleases },
      facts: ['Signed and notarized', 'A system input source', 'Nothing leaves the device'],
    },
  ],

  setup: {
    heading: 'Turning it on',
    lede: 'On iPhone and iPad, a new keyboard is turned on in Settings. On a Mac, the installer turns it on.',
    ios: {
      heading: 'iPhone and iPad',
      steps: [
        'Install Obadh and open it once.',
        'Settings › Obadh › Keyboards, and turn Obadh on.',
        'Turn on Allow Full Access on the same screen. <a href="/faq/#full-access">What it changes</a> is short.',
        'Hold the globe key in any app and pick Obadh.',
      ],
    },
    macos: {
      heading: 'Mac',
      steps: [
        'Open Obadh.dmg, then double-click Install Obadh.',
        'Click Get Started, then Add Obadh, and enter your password.',
        'When macOS asks to enable <span lang="bn">বাংলা (অবাধ)</span>, click Allow.',
        'Switch to it with the globe key or Control-Space.',
      ],
    },
    after:
      'Type <code>ami banglay likhchi</code> and you should get <span lang="bn">আমি বাংলায় লিখছি</span>. If a letter comes out wrong, <a href="/guide/">the writing guide</a> has every rule of the scheme.',
  },

  soon: {
    heading: 'Not yet',
    lede: 'Nobody has started these. Each needs an input method written against its own framework, and any one of them could be yours.',
    rows: [
      { name: 'Linux', state: 'building', stateLabel: 'Coming', line: 'IBus and Fcitx5, X11 and Wayland' },
      { name: 'Android', state: 'building', stateLabel: 'Coming', line: 'An input method service over the engine' },
      { name: 'Windows', state: 'building', stateLabel: 'Coming', line: 'A Text Services Framework provider' },
      { name: 'ChromeOS', state: 'building', stateLabel: 'Coming', line: 'A browser-extension input method' },
    ],
    action: { label: 'Where to start', href: '/contribute/' },
  },

  source: {
    heading: 'Build it yourself',
    lede: 'Everything is MIT licensed, and each repository builds on its own.',
    repos: [
      { repo: 'engine', name: 'obadh_engine', body: 'The Rust engine, and the command-line tool.' },
      { repo: 'ios', name: 'obadh-ios', body: 'The iPhone and iPad keyboard.' },
      { repo: 'macos', name: 'obadh-macos', body: 'The Mac input method.' },
    ],
  },
};
