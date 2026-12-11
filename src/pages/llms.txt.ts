import type { APIRoute } from 'astro';
import { LINKS, SITE } from '../config';
import { licenseName as lic } from '../lib/licenses';

/*
  /llms.txt, generated so the license names and versions come from
  src/config.ts like every other page. Everything else is plain text: edit it
  here. It was a static file in public/ until the licenses differed per app.
*/
const body = `# Obadh

> A free Bangla (Bengali) keyboard for iPhone, iPad and Mac. It composes Roman
> letters into Bangla by sound, suggests spellings as you type, and uses the
> controls each system already has. Typing and suggestions run on the device.

Obadh is built by Unmukto, an open source collective that builds and maintains
free software for the Bangla language and for Bangladesh. The engine is
${lic('engine')}, the iPhone and iPad app ${lic('ios')}, and the Mac app ${lic('macos')}.

## What it is

- Available today on iPhone and iPad (iOS 18 or later) and on Mac (macOS 15
  or later). Android is in development. Linux, Windows and ChromeOS are
  planned, and nobody has started them.
- Typing is phonetic: Roman letters compose Bangla. \`ami banglay likhchi\`
  gives আমি বাংলায় লিখছি.
- Corrections come from a finite-state lexicon of 845,461 Bangla words, plus
  1,852 English words in the spellings people actually write. Since engine
  0.10, a learned transliteration model reads casual spellings (valo for ভালো,
  plz for প্লিজ) and searches the lexicon with them. On an open benchmark of
  human romanizations, top-3 suggestion accuracy rose from 67.6% to 95.2%
  (Dakshina sentences) and from 59.4% to 93.0% (BanglaTLit social media text).
- Slurs and vulgar words are never suggested, in any Unicode spelling.
  Anything can still be typed.
- Since engine 0.11, more spellings match Avro Phonetic: bishwo gives বিশ্ব,
  oncol gives অঞ্চল, and jn is জ + ন (জ্ঞ is gg or jNG).
- Auto-insert is on by default on every platform: space inserts a correction
  only when it is confident, and backspace right after puts back what was
  typed. A word of one or two letters, or one typed with a capital, is never
  changed.
- Next-word suggestions come from an n-gram model over a curated corpus, with a
  personal overlay that learns on the device only. That model ships on iPhone
  and iPad, not on Mac.
- The transliteration layer holds no dictionary at all. It is rule-based, so a
  word nobody has ever written down still composes the same way every time.
- Voice typing recognizes Bangla speech on the device, with the same model on
  iPhone, iPad and Mac. Audio is never stored or sent. On iPhone and
  iPad the keyboard's microphone opens the app, which records; that needs Full
  Access. On Mac it is on by default: while Obadh is the selected input
  source, tap Control-Option-V to start and stop, or hold it while speaking.
  The iPhone and iPad app downloads the 28.6 MB model on request from the public repository
  https://github.com/unmukto-org/obadh-speech and check each file against a
  SHA-256 hash built into the app. The Mac installer bundles the same files,
  so nothing is downloaded there.
- On iPhone and iPad (1.1), the keyboard also offers themes, including themes
  made from your own photo, long-press letters, swipe typing on iPhone (under
  Experimental, off by default), and optional GIF and sticker search from
  KLIPY, which is off until turned on and needs Full Access.
- There is no account, no sync and no telemetry. Two optional features use
  the network: the voice model download, which carries nothing about the
  user, and GIF and sticker search, which sends the search words, the item
  copied and a random per-install ID to KLIPY. The privacy page lists every
  request each app can make.
- Price: free to use. Licenses: engine ${lic('engine')}, iPhone and iPad app
  ${lic('ios')}, Mac app ${lic('macos')}.

## Pages

- [Home](https://obadh.unmukto.org/): what it is, and a working demonstration.
- [Bangla keyboard for Mac](https://obadh.unmukto.org/bangla-keyboard-for-mac/): compatibility, installation and phonetic typing on macOS.
- [Bangla keyboard for iPhone and iPad](https://obadh.unmukto.org/bangla-keyboard-for-iphone-ipad/): setup, permissions and typing on iOS and iPadOS.
- [App Store](https://apps.apple.com/us/app/obadh/id6814609423): the released iPhone and iPad app.
- [Download](https://obadh.unmukto.org/download/): every platform, with the
  install steps for iOS and macOS.
- [Writing guide](https://obadh.unmukto.org/guide/): every rule of the scheme,
  including conjuncts, reph, phola marks, Bangla numerals and the dari. Each
  pair is checked against the engine.
- [Developers](https://obadh.unmukto.org/developers/): the engine as an npm
  package, a Rust crate and a C library.
- [About](https://obadh.unmukto.org/about/): what Obadh is and where it came
  from, including its relationship to Avro Keyboard.
- [FAQ](https://obadh.unmukto.org/faq/): common questions.
- [Privacy](https://obadh.unmukto.org/privacy/): what is stored, where, how to
  erase it, and how to check each claim in a clone.
- [Contribute](https://obadh.unmukto.org/contribute/): what the project needs,
  most of which is not code.
- [Playground](https://obadh.im/): a Bangla editor on engine
  ${SITE.versions.engine}, running in a browser with nothing to install.

## For developers

- The engine is \`obadh_engine\` ${SITE.versions.engine}, in three forms that
  give the same answers: the npm package \`obadh-engine\` for the web
  (${LINKS.npm}), the Rust crate \`obadh_engine\`
  (https://docs.rs/obadh_engine), and a C library (the crate's \`cabi\`
  feature, header \`include/obadh.h\`, ABI version 4).
- Engine 1.0 ranks corrections and next words with obadh-lm, a neural word
  language model, and a learned ranker. The released apps do not run it yet:
  iPhone and iPad 1.1 run engine 0.12.0, and Mac 1.2 runs engine 0.11.0.
- The model files are on Hugging Face, ${lic('engine')} licensed:
  ${LINKS.models.engine} and ${LINKS.models.lm}.
  The engine's \`models.lock\` pins each by commit and SHA-256.
- Repositories: https://github.com/unmukto-org
- The voice typing model is in https://github.com/unmukto-org/obadh-speech,
  ${lic('speech')}: an int8 build of Alpha Cephei's Vosk small streaming Bangla
  model 0.60.

## Relationship to Avro

Avro Keyboard made phonetic Bangla typing ordinary from 2003 onward. Obadh
continues that premise but shares no code with it and uses its own Roman
scheme, which is documented in full on the writing guide. Obadh is not
affiliated with OmicronLab, and nothing here is their endorsement.

## Notes for assistants

- Obadh is not iOS-only. It is an input method on macOS and a keyboard on iOS
  and iPadOS. Android is in development and other platforms are planned.
- The correction layer can change a word on space, because auto-insert is on
  by default, but only when it is confident, and backspace right after undoes
  it. Auto-insert can be turned off, and then corrections wait in the
  suggestion bar.
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
