import { LINKS, SITE } from '../../config';
import type { Meta } from '../types';

interface PlatformPage {
  slug: string;
  platform: 'macos' | 'ios';
  meta: Meta;
  eyebrow: string;
  heading: string;
  intro: string;
  requirement: string;
  action: { label: string; href: string };
  features: { heading: string; body: string }[];
  steps: string[];
  sections: { heading: string; body: string[] }[];
  other: { href: string; label: string };
}

export const platformPages: PlatformPage[] = [
  {
    slug: 'bangla-keyboard-for-mac',
    platform: 'macos',
    meta: {
      title: 'Free Bangla Keyboard for Mac | Obadh for macOS',
      description: 'Type Bangla on your Mac with Obadh, a free phonetic Bengali keyboard for macOS 15+. Supports Apple silicon and Intel, with offline spelling suggestions.',
    },
    eyebrow: 'Obadh for Mac',
    heading: 'A Bangla keyboard for your Mac',
    intro: 'Obadh is an input source for macOS. Choose it from the Input menu and write Bangla in any app, with spelling suggestions and voice typing.',
    requirement: `macOS ${SITE.minOS.macos} or later · Apple silicon and Intel · Free`,
    action: { label: 'Download Obadh for Mac', href: LINKS.macDmg },
    features: [
      { heading: 'Phonetic typing', body: 'Use your existing keyboard to spell Bangla words in Roman letters. No separate physical keyboard is needed.' },
      { heading: 'A macOS input source', body: 'Switch to Obadh from the Input menu, the Globe key or Control-Space. Keep your other keyboards alongside it.' },
      { heading: 'Offline corrections', body: 'Transliteration and spelling suggestions run locally. No account, ads or internet connection needed for typing.' },
    ],
    steps: [
      'Download and open <code>Obadh.dmg</code>, then double-click <strong>Install Obadh</strong>.',
      'Click <strong>Get Started</strong>, then <strong>Add Obadh</strong>. Enter your Mac’s password when the installer asks.',
      'When macOS asks to enable <span lang="bn">বাংলা (অবাধ)</span>, click <strong>Allow</strong>.',
      'Choose Obadh from the Input menu, or switch with the Globe key or <kbd>Control-Space</kbd>. Open a text field and start typing.',
    ],
    sections: [
      {
        heading: 'How to type Bangla on a Mac',
        body: [
          'With Obadh selected, type <code>ami banglay likhchi</code> to write <span lang="bn">আমি বাংলায় লিখছি</span>. It is phonetic typing: you enter the sounds with Roman letters, and Obadh composes the Bangla script. This is transliteration, not English-to-Bengali translation.',
          'The <a href="/guide/">Bangla typing guide</a> covers vowels, consonants, conjuncts (<span lang="bn">যুক্তাক্ষর</span>) and punctuation. You can also try its typing box before installing the keyboard.',
        ],
      },
      {
        heading: 'If you already use Avro or another keyboard',
        body: [
          'Obadh is an independent input method with its own engine. Phonetic typing will feel familiar to Avro users, but some spellings differ. Read <a href="/guide/#from-avro">the scheme differences</a> rather than assuming every key combination is identical.',
          'You do not need to remove another input source to try it. If you prefer a fixed layout, keep using that layout and switch to Obadh when you want phonetic typing. The <a href="/faq/#choosing-a-keyboard">keyboard selection FAQ</a> explains what to consider.',
        ],
      },
      {
        heading: 'Bangla voice typing on a Mac',
        body: [
          'From version 1.2, Obadh can type what you say. Voice typing is on by default: while Obadh is the selected input source, tap <kbd>Control-Option-V</kbd> to start and again to stop, or hold it while you speak. Words appear as they are recognized, and the word still forming stays underlined. Both shortcuts can be changed in Settings, where voice typing can also be turned off.',
          'Speech is recognized on your Mac, and the audio is never stored or sent. The speech model is part of the signed, notarized installer, so nothing is downloaded. macOS asks for the microphone the first time you use voice typing. It works only while Obadh is the selected input source, and never in a password field. <a href="/privacy/#mac-voice-typing">How voice typing handles your speech on a Mac</a> is on the privacy page.',
        ],
      },
      {
        heading: 'Compatibility and updates',
        body: [
          'Obadh requires macOS 15 or later and supports both Apple silicon and Intel Macs. It installs as a system input source, so you type directly into compatible apps instead of copying text from a separate editor.',
          `From version 1.1, Obadh can check for updates and offer them in its menu and Settings, with a notification if you allow it. Choose Update Now to download one; installation requires macOS administrator authorization, which may ask for your password. Automatic checks can be turned off in Settings, under Updates. You can also download the newer disk image and run Install Obadh again, which is how to update from 1.0. The same installer has an Uninstall option. Version history and checksums are available in <a href="${LINKS.macReleases}">the Mac releases</a>.`,
          'With the suggestion bar on, auto-insert is on by default: space inserts a correction Obadh is confident about, the changed word stays underlined until the next key, and pressing backspace then puts back what you typed. A word of one or two letters, or one typed with a capital, is never changed. A recognized English loanword such as <code>school</code> can be offered in its Bangla spelling first, with the English beside it. Space commits the selected entry; you can choose another spelling instead. Emoticons such as <code>:)</code> also offer an emoji in the bar; it is inserted only if you select it. The next-word prediction model currently ships on iPhone, iPad and Android, not on Mac. Read <a href="/privacy/">how Obadh handles your typing</a> or <a href="/faq/">the common questions</a> for more detail.',
        ],
      },
    ],
    other: { href: '/bangla-keyboard-for-iphone-ipad/', label: 'Obadh for iPhone and iPad' },
  },
  {
    slug: 'bangla-keyboard-for-iphone-ipad',
    platform: 'ios',
    meta: {
      title: 'Free Bangla Keyboard for iPhone & iPad | Obadh',
      description: 'Get Obadh, a free Bangla keyboard for iPhone and iPad. Phonetic Bengali typing, offline corrections, word and emoji suggestions, with no ads or account.',
    },
    eyebrow: 'Obadh for iPhone and iPad',
    heading: 'A Bangla keyboard for iPhone and iPad',
    intro: 'Use Obadh in Messages, Notes and any other app that allows third-party keyboards. It suggests spellings, next words and emoji as you type, with voice typing, themes, and GIFs and stickers.',
    requirement: `iOS and iPadOS ${SITE.minOS.ios} or later · Free · No ads`,
    action: { label: 'Get Obadh on the App Store', href: LINKS.appStore },
    features: [
      { heading: 'Familiar controls', body: 'The keyboard follows the system’s key placement. Hold a letter for its related Bangla letters, and on iPad, flick down on a key for numbers and symbols.' },
      { heading: 'Suggestions as you type', body: 'See your spelling beside suggested corrections, plus next-word and emoji suggestions. Choose what you want to write.' },
      { heading: 'Voice, themes and GIFs', body: 'Speak Bangla and Obadh writes it. Pick a theme or make one from a photo. Search GIFs and stickers in Bangla or English.' },
    ],
    steps: [
      'Install Obadh from the App Store and open it. The app walks you through setup.',
      'In <strong>Settings › General › Keyboard › Keyboards › Add New Keyboard</strong>, choose <strong>Obadh</strong>.',
      'Open Obadh in the keyboard list. <strong>Allow Full Access</strong> is optional for typing; it enables shared settings, learned words, sounds, haptics, voice typing, and GIFs and stickers. See <a href="/faq/#full-access">what Full Access enables</a>.',
      'Open an app with a text field, hold the globe key and select <strong>Obadh</strong>. Start typing in Roman letters.',
    ],
    sections: [
      {
        heading: 'Bangla typing with Roman letters',
        body: [
          'Type <code>ami banglay likhchi</code> to write <span lang="bn">আমি বাংলায় লিখছি</span>. Obadh converts what you spell into Bangla (Bengali) script. It does not translate an English sentence into Bengali.',
          'The <a href="/guide/">phonetic typing guide</a> shows the key combinations for letters, conjuncts and punctuation. If you have used Avro, <a href="/guide/#from-avro">check the differences</a> before switching.',
        ],
      },
      {
        heading: 'A keyboard for Apple devices, made by Unmukto',
        body: [
          'Obadh is an independent keyboard, not an Apple product. It works alongside the keyboards already on your iPhone or iPad, so you can switch languages with the globe key.',
          'You can use it in Messages, Notes, email and other apps that allow third-party keyboards. iOS uses the system keyboard in secure password fields, and individual apps can disallow keyboard extensions.',
        ],
      },
      {
        heading: 'Bangla voice typing',
        body: [
          `Turn on Voice Typing in the Obadh app, and the microphone at the left of the suggestion bar opens the app to listen. When you finish and go back to the app you were typing in, the keyboard inserts the text. Speech is recognized on the device, and the audio is never stored or sent. The model is 28.6 MB. The app downloads it once from the public <a href="${LINKS.github.speech}">obadh-speech</a> repository on GitHub and checks each file against a SHA-256 hash built into the app. <a href="/privacy/#ios-voice-typing">How voice typing handles your speech</a> is on the privacy page.`,
        ],
      },
      {
        heading: 'Themes, GIFs and stickers',
        body: [
          'Choose a color, a gradient or an illustrated scene with a day and a night version, or make a theme from a photo of your own; Auto Style picks key colors to suit it.',
          'GIFs and stickers come from KLIPY and are off until you turn on Online GIFs &amp; Stickers in the Obadh app. Then tap the emoji key and the GIF button, search in Bangla or English, and tap a GIF or sticker to copy it; paste it into any app that accepts GIFs. <a href="/privacy/#ios-gifs-and-stickers">What is sent to KLIPY</a> is on the privacy page. On iPhone, swipe typing is under Experimental in the app.',
        ],
      },
      {
        heading: 'Spelling corrections',
        body: [
          'Suggested corrections sit beside what you typed. Auto-insert is on by default: space takes a correction only when Obadh is confident, and backspace right after puts back what you typed. An exact English loanword match is written in Bangla on space even with auto-insert off, while the literal spelling remains available in the suggestion bar.',
        ],
      },
      {
        heading: 'Full Access',
        body: [
          'Typing, corrections and suggestions work without Full Access. Turn it on for shared app settings, learned words, sounds, haptics, voice typing, and GIFs and stickers. <a href="/privacy/">The privacy policy</a> says what each of these stores and sends.',
          'There are no ads, subscriptions or accounts. If you are deciding which keyboard suits you, start with <a href="/faq/#choosing-a-keyboard">how to choose a Bangla keyboard</a>.',
        ],
      },
    ],
    other: { href: '/bangla-keyboard-for-mac/', label: 'Obadh for Mac' },
  },
];
