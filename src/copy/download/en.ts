import type { DownloadContent } from '../types';
import { licenseName as lic } from '../../lib/licenses';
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

  Five anchors are a contract, linked from other pages: macos, ios,
  turning-it-on, other-platforms, build-from-source.

  Android is in development and listed under "Not yet". Its release card,
  setup steps and repository row wait on branch release/2026-12 until 0.3.0
  is released.
*/
export const download: DownloadContent = {
  meta: {
    title: 'Download Obadh: Bangla keyboard for iPhone, iPad and Mac',
    description:
      'Install the free Obadh Bangla keyboard on iPhone, iPad or Mac, with the steps to turn it on for each device.',
    ogTitle: 'Download Obadh',
    ogDescription:
      'A free Bangla keyboard for iPhone, iPad and Mac, with the steps to turn it on.',
    ogImage: 'download.png',
    ogImageAlt:
      'The Roman string obadhe bangla likhun above the Bangla it composes, অবাধে বাংলা লিখুন',
  },

  eyebrow: 'Download',
  heading: 'Download Obadh',
  standfirst: 'Free for iPhone, iPad and Mac.',

  releasesHeading: 'Available now',

  releases: [
    {
      id: 'ios',
      name: 'iPhone & iPad',
      requirement: `iOS and iPadOS ${SITE.minOS.ios} or later`,
      action: { label: 'Get it on the App Store', href: LINKS.appStore },
      altAction: { label: 'iPhone & iPad guide', href: '/bangla-keyboard-for-iphone-ipad/' },
      facts: ['Free, no account', 'A system keyboard extension', 'Works offline'],
    },
    {
      id: 'macos',
      name: 'Mac',
      requirement: `macOS ${SITE.minOS.macos} or later, Apple silicon and Intel`,
      action: { label: 'Download for Mac', note: `Version ${SITE.versions.macos}`, href: LINKS.macDmg },
      altAction: { label: 'All releases', href: LINKS.macReleases },
      facts: ['Signed and notarized', 'A system input source', 'Voice typing included'],
    },
  ],

  setup: {
    heading: 'Turning it on',
    lede: 'On iPhone and iPad, a new keyboard is turned on in Settings. On a Mac, the installer turns it on.',
    ios: {
      heading: 'iPhone and iPad',
      steps: [
        'Install Obadh and open it once.',
        'Settings › Apps › Obadh › Keyboards, and turn Obadh on.',
        'For voice typing, GIFs and stickers, sounds and haptics, also turn on Allow Full Access. <a href="/faq/#full-access">What Full Access enables</a>.',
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
    lede: 'Android is in development. The others have not been started; each needs an input method written for its own framework.',
    rows: [
      { name: 'Android', state: 'building', stateLabel: 'In development', line: 'A keyboard app, in obadh-android' },
      { name: 'Linux', state: 'building', stateLabel: 'Planned', line: 'IBus and Fcitx5, X11 and Wayland' },
      { name: 'Windows', state: 'building', stateLabel: 'Planned', line: 'A Text Services Framework provider' },
      { name: 'ChromeOS', state: 'building', stateLabel: 'Planned', line: 'A browser-extension input method' },
    ],
    action: { label: 'Where to start', href: '/contribute/' },
  },

  source: {
    heading: 'Build it yourself',
    // License names come from SITE.licenses.
    lede: `The engine is ${lic('engine')}, and the iPhone and iPad app and the Mac app are ${lic('ios')}. Each repository builds on its own.`,
    repos: [
      { repo: 'engine', name: 'obadh_engine', body: 'The Rust engine, and the command-line tool.' },
      { repo: 'ios', name: 'obadh-ios', body: 'The iPhone and iPad keyboard.' },
      { repo: 'macos', name: 'obadh-macos', body: 'The Mac input method.' },
    ],
  },
};
