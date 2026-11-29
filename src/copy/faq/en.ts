import type { FaqContent } from '../types';
import { licenseName as lic } from '../../lib/licenses';
import { LINKS } from '../../config';

/**
 * The rule on this page: `lead` is the answer. Yes, no, completely, three,
 * GitHub. `answer` is at most one short paragraph under it, and most entries
 * would be better without even that.
 *
 * Lead and answer are also the FAQPage structured data, joined in that order,
 * so nothing here may be shortened for one audience only.
 *
 * The standfirst counts the entries. Add or remove one and the number changes.
 *
 * Two rules this page kept getting wrong. It does not explain the architecture:
 * the Rust engine, the C ABI and the lexicon internals are on /about/, where a
 * person who came looking for them will find them. And it does not explain
 * phonetic typing, whoever is reading this has typed Bangla by sound for
 * years. What belongs here is what is specific to Obadh and checkable against
 * the repositories.
 */
export const faq: FaqContent = {
  meta: {
    title: 'Bangla Keyboard FAQ: Mac, iPhone, iPad & Android | Obadh',
    description:
      'Choosing a Bangla keyboard for Mac, iPhone, iPad or Android? Read about Obadh’s phonetic typing, offline use, privacy, Full Access and differences from Avro.',
    ogImage: 'faq.png',
    ogImageAlt:
      'The Roman string aji e probhate robir kor above the Bangla it composes, আজি এ প্রভাতে রবির কর',
  },

  eyebrow: 'FAQ',
  heading: 'Questions about typing Bangla with Obadh',
  standfirst:
    'Each question is answered in its first line, with the detail underneath. If yours is not here, the <a href="/guide/">writing guide</a> covers the scheme and <a href="/download/">the download page</a> covers installation.',

  groups: [
    {
      id: 'cost-and-privacy',
      heading: 'Cost, privacy, and what it needs',
      items: [
        {
          id: 'cost',
          question: 'Is Obadh free?',
          lead: 'Yes. The keyboard is free to use, with no ads and no account to make.',
          answer: [
            `The engine is ${lic('engine')}, the iPhone and iPad app ${lic('ios')}, the Mac app ${lic('macos')} and the Android app ${lic('android')}, so anyone can read the source, change it, or ship their own version, including for a platform Obadh has not reached yet. <a href="/about/#the-license">What each license lets you do</a> is on the about page.`,
          ],
        },
        {
          id: 'privacy',
          question: 'Does anything I type leave my device?',
          lead: 'No.',
          answer: [
            'Transliteration, corrections, next-word suggestions and emoji search all happen on the device. There is no account, no sync and no telemetry. The few requests an app can make, such as the iPhone, iPad or Android app downloading the voice typing model, carry nothing you type. <a href="/privacy/">What Obadh does with your typing</a> lists each of them, names the file behind each claim, and shows you how to check them in a clone.',
          ],
        },
        {
          id: 'offline',
          question: 'Does Obadh work without an internet connection?',
          lead: 'Completely.',
          answer: [
            'Turn off Wi-Fi and mobile data and nothing about typing changes: the rules, the 845,461-word dictionary, the transliteration model and, on iPhone, iPad and Android, the next-word model are all inside the app already. Voice typing on iPhone, iPad and Android needs one download first, and then works offline too. On a Mac the speech model comes with the installer.',
          ],
        },
        {
          id: 'full-access',
          question: 'Why does the iOS keyboard ask for Full Access, and what if I say no?',
          lead: 'For three things: the sound and the tap you get as you type, voice typing, and the settings you chose in the Obadh app.',
          answer: [
            'Say no and the keyboard still works. You type, the Bangla appears, corrections and suggestions come. What you lose is the typing sounds and the haptics, each of which has its own switch in the app, voice typing, any setting you change in the app, and the words it would have learned from you. The <a href="/download/#turning-it-on">install steps</a> say where the switch is.',
          ],
        },
      ],
    },

    {
      id: 'coming-from-another-keyboard',
      heading: 'Coming from another keyboard',
      items: [
        {
          id: 'choosing-a-keyboard',
          question: 'How do I choose a Bangla keyboard?',
          lead: 'The best Bangla keyboard for you depends on your device and how you prefer to type.',
          answer: [
            'Obadh is a free option for phonetic typing on <a href="/bangla-keyboard-for-mac/">Mac</a>, <a href="/bangla-keyboard-for-iphone-ipad/">iPhone and iPad</a> and <a href="/download/#android">Android</a>, with offline corrections and no ads. If you use a fixed layout such as Bijoy, you may prefer to keep it. If you already type with Avro, check <a href="/guide/#from-avro">the scheme differences</a> and try the <a href="/guide/#try">typing box</a> before switching.',
          ],
        },
        {
          id: 'apple-keyboard',
          question: 'Is Obadh an Apple Bangla keyboard?',
          lead: 'It is an independent Bangla keyboard for Apple devices, made by Unmukto.',
          answer: [
            'On iPhone and iPad, Obadh is a keyboard extension; on Mac, it is a system input source. It is not made by Apple. You can keep your existing keyboards and switch between them.',
          ],
        },
        {
          id: 'avro-scheme',
          question: 'Can I type in Obadh the way I type in Avro?',
          lead: 'Almost. Four things are spelled differently: long vowels, the diphthongs, a bare <code>w</code>, and <span lang="bn">খণ্ড ত</span>.',
          answer: [
            'The guide keeps all four in <a href="/guide/#from-avro">one section</a>, and <a href="/guide/#traps">the ones people trip on</a> are near the top of the page.',
          ],
        },
        {
          id: 'why-another',
          question: 'Why build another Bangla keyboard when Avro exists?',
          lead: 'So you can type Bangla the same way on every device you own, from something anyone is free to read, change and build on.',
          answer: [
            'Avro made writing Bangla by sound ordinary, and that part is not up for revisiting. But a keyboard has to be written again for every platform it reaches. <a href="/about/#where-it-came-from">Where it came from</a> is the longer answer, including what the two projects do and do not share.',
          ],
        },
        {
          id: 'bijoy',
          question: 'I type Bijoy at work. Is Obadh any use to me?',
          lead: 'Keep Bijoy for that work.',
          answer: [
            'Someone trained on a fixed layout, typing all day, is faster than almost anyone typing by sound, and Bijoy is what offices, newsrooms and job-exam typing tests are set on. Obadh is for the rest of your typing, on whatever device is in front of you. On a Mac the two are input sources in the same list.',
          ],
        },
        {
          id: 'regional-spelling',
          question: 'I write Bangla in West Bengal, not Bangladesh. Is this scheme for me?',
          lead: 'Yes. Obadh composes whatever you spell, and the part that turns your letters into Bangla holds no dictionary at all.',
          answer: [
            'Corrections are the part that leans: they are built from Bangla Wikipedia, curated books and the archive of a Bangladeshi newspaper. When space inserts a correction you did not want, backspace puts your spelling back, and that, or picking your own spelling out of the strip once, protects it from correction. English loanwords are the exception, and the next two answers say how. A word that is missing, or ranked wrongly, is one line in <a href="https://github.com/unmukto-org/obadh_autocorrect_dataset">obadh_autocorrect_dataset</a>.',
          ],
        },
      ],
    },

    {
      id: 'typing-with-it',
      heading: 'Typing with it',
      items: [
        {
          // The Bangla word in this question is rendered as plain text by the
          // JSON-LD, which is what the `name` value needs.
          id: 'conjuncts',
          question: 'How do I type <span lang="bn">যুক্তাক্ষর</span>?',
          lead: 'Type the consonants in a row and Obadh joins them: <code>kt</code> gives <span lang="bn">ক্ত</span>, <code>ndr</code> gives <span lang="bn">ন্দ্র</span>, three consonants and all.',
          answer: [
            'To keep two apart, put an <code>o</code> between them, so <code>kk</code> is <span lang="bn">ক্ক</span> and <code>kok</code> is <span lang="bn">কক</span>. Reph is a doubled r before the letter it sits over: <code>rrk</code> gives <span lang="bn">র্ক</span>. The guide has <a href="/guide/#conjuncts">the conjuncts</a>, <a href="/guide/#reph">reph</a> and <a href="/guide/#phola">the phola marks</a> as full tables, and <a href="/guide/#jna">the two ways to type <span lang="bn">জ্ঞ</span></a>.',
          ],
        },
        {
          id: 'english-words',
          question: 'What about English words mixed into Bangla?',
          lead: 'Just type them. <code>aYp</code> gives <span lang="bn">অ্যাপ</span>, <code>waTar</code> gives <span lang="bn">ওয়াটার</span>, <code>box</code> gives <span lang="bn">বক্স</span>.',
          answer: [
            'Autocorrect knows 1,776 English words in the spellings people really write, and <a href="/guide/#loanwords">loanwords</a> have a section of their own in the guide. On iPhone and iPad, an exact match is written in Bangla on space, whether or not auto-insert is on, and your own spelling stays in the strip in quotes. A near miss is only ever a suggestion. If the English should stay in Latin letters, switch keyboards and come back; a word you left half-finished is still where you left it.',
          ],
        },
        {
          // The id predates the change of default and is kept, because it is an anchor.
          id: 'autocorrect-default',
          question: 'Does Obadh change a word on its own?',
          lead: 'When it is confident, yes, and backspace right after puts back what you typed.',
          answer: [
            'Auto-insert is on by default on every platform. Space takes the top correction only when what you typed is not a word at all, is much rarer than the correction, or is a casual spelling the transliteration model is confident about. A word of one or two letters, or one typed with a capital, is never changed. Backspace right after puts your spelling back and keeps it from being corrected again. On a Mac the changed word stays underlined until the next key, and that is when backspace can undo it.',
            'Turn auto-insert off in the app’s settings and the corrections wait in the strip instead, one tap away. One case does not depend on that switch: on iPhone and iPad, an English word the loanword list knows exactly is written in Bangla when you press space, with what you typed kept beside it in quotes.',
          ],
        },
        {
          id: 'voice-typing',
          question: 'Can I type Bangla by voice?',
          lead: 'Yes, on iPhone, iPad, Mac and Android. Speech is recognized on the device, by the same model on each, and the audio is never stored or sent.',
          answer: [
            'On iPhone and iPad, turn on Voice Typing in the Obadh app, and the keyboard’s microphone opens the app to listen; that needs Full Access. On a Mac, voice typing is on by default: while Obadh is the selected input source, tap <kbd>Control-Option-V</kbd> to start and again to stop, or hold it while you speak. Both shortcuts can be changed in Settings. On Android, tap the microphone on the keyboard’s toolbar, and the keyboard itself listens.',
            `The model is 28.6 MB. The iPhone, iPad and Android apps download it once, when you ask, from the public <a href="${LINKS.github.speech}">obadh-speech</a> repository, and check each file against a SHA-256 hash built into the app. The Mac installer already contains it, so nothing is downloaded there. The system asks for the microphone permission the first time you use voice typing, and it is not available in password fields. <a href="/privacy/">The privacy page</a> says what each app records, downloads and keeps.`,
          ],
        },
        {
          id: 'any-app',
          question: 'Can I use Obadh in any app?',
          lead: 'Yes. Messages, mail, notes, browsers, editors, anywhere the system lets a keyboard in.',
          answer: [
            'Obadh installs as a system input method, not as an app you type inside, so there is nothing to open first and nothing to paste out of. Two exceptions belong to iOS rather than to Obadh: secure fields always bring up the system keyboard, and an app is allowed to refuse third-party keyboards outright, which some banking apps do.',
          ],
        },
      ],
    },

    {
      id: 'devices-and-the-project',
      heading: 'Devices, and the project',
      items: [
        {
          id: 'mac',
          question: 'I want to type Bangla on my Mac. What are my options?',
          lead: 'You can keep more than one input source on your Mac.',
          answer: [
            'Obadh adds phonetic Bangla typing on macOS 15 or later, on Apple silicon and Intel. It runs alongside your existing input sources, so you can try it without removing another keyboard. The <a href="/bangla-keyboard-for-mac/">Mac keyboard guide</a> covers installation, switching keyboards and what to expect.',
          ],
        },
        {
          id: 'other-platforms',
          question: 'When will there be a Linux, Windows or ChromeOS version?',
          lead: 'No dates, and none of the three has been started in the open yet.',
          answer: [
            'iPhone, iPad, Mac and Android are what you can install today. Each of the others needs an input method written against its own framework, and that is <a href="/download/#other-platforms">most of the work</a>. In the meantime, on Linux, OpenBangla Keyboard is free software and carries Avro Phonetic alongside Probhat, Munir Optima and Jatiya.',
          ],
        },
        {
          id: 'bugs-and-help',
          question: 'I found a bug, or I want to work on this. Where do I go?',
          lead: 'GitHub, in the repository that owns the problem.',
          answer: [
            '<a href="https://github.com/unmukto-org/obadh_engine">obadh_engine</a> for a wrong letter or a rule that misfires, <a href="https://github.com/unmukto-org/obadh-ios">obadh-ios</a> for the keyboard, <a href="https://github.com/unmukto-org/obadh-macos">obadh-macos</a> for the Mac input method, <a href="https://github.com/unmukto-org/obadh-android">obadh-android</a> for the Android keyboard. <a href="/contribute/">Where to start</a> has the rest, including <a href="/contribute/#reporting-something-that-is-wrong">a test that tells you which repository</a> a problem belongs to.',
          ],
        },
      ],
    },
  ],
};
