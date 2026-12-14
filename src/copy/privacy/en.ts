import type { ArticleContent } from '../types';

/*
  The question a person arrives with is "does this keyboard read what I type?",
  and the heading and the standfirst answer it before anything else. Every
  section under them says what you get, what it keeps, what it reads, how to
  erase it, how to check, never what the software is made of.

  Shared claims belong together; networking, permissions and storage belong to
  the platform they describe. Check the released tags, not unreleased work on
  an app repository's main branch, and revise the policy before shipping a
  change to what an app sends or keeps.

  Reviewed against obadh-ios release/1.1 at d81e6f9 (version 1.1, build 329,
  the build submitted to the App Store: voice typing, and GIF and sticker search
  through KLIPY in the keyboard) and obadh-macos tag v1.2 (voice typing; updater
  unchanged since 8da440c) and obadh-android 0.3.0, build 9 (Google Play).
  Keep these baselines explicit: a config version bump must not silently extend
  this policy's claims to software whose privacy behavior has not been reviewed.
*/
export const privacy: ArticleContent = {
  meta: {
    title: 'Obadh privacy policy',
    description:
      'What Obadh keeps on your device, when it connects to the internet, and how to delete its data on iPhone, iPad, Mac and Android.',
    ogImage: 'privacy.png',
    ogImageAlt: 'The Roman string ami tOmay bhalObasi above the Bangla it composes, আমি তোমায় ভালোবাসি',
  },

  eyebrow: 'Privacy',
  heading: 'What Obadh keeps, and what it sends',
  standfirst:
    'Ordinary typing, corrections and suggestions run on your device. On phones and tablets, voice typing downloads its speech model once, and online GIF and sticker searches go to KLIPY. What Obadh learns stays on your device, and you can erase it.',

  // The App Store privacy link points here, so this date is part of the page.
  // It matches SITE.privacyUpdated, which is what the <time> element carries.
  updated: '13 December 2026',

  sections: [
    {
      body: [
        'A keyboard sees your messages, your searches and the words you would not say out loud, so it is fair to ask what it does with them. Each section below describes one behavior and names the source files behind it, so you can check it.',
        'This page covers Obadh 1.1 for iPhone and iPad, Obadh 1.2 for Mac, and Obadh 0.3.0 for Android on Google Play. Obadh is published by Unmukto.',
      ],
    },

    {
      heading: 'Accounts and app stores',
      id: 'what-obadh-collects',
      body: [
        'Obadh has no user accounts, analytics SDK or crash-reporting SDK. App stores handle downloads and distribution under their own policies. If you join a Google Play test, Google explains what test information it shares with Unmukto before you opt in.',
        'The mobile sections below describe the information sent to GitHub when you download the speech model and to KLIPY when you use online GIFs and stickers.',
      ],
    },

    {
      heading: 'Typing and suggestions stay on your device',
      id: 'what-obadh-sends',
      body: [
        'Transliteration, autocorrect, next-word suggestions where available, and emoji search run locally against data bundled with the app. They do not send the text you type to a server, and typing still works without an internet connection.',
        'Every app uses the same Rust engine. Its runtime dependencies provide serialization, finite-state transducers, memory mapping and hashing; the engine contains no HTTP client or socket code.',
      ],
    },

    {
      heading: 'On iPhone and iPad, two optional features connect',
      id: 'ios-networking',
      body: [
        'Typing, corrections, suggestions and emoji search make no network requests, with or without Full Access. The download includes the autocorrect lexicon, the transliteration model and the next-word model, so all of them work in airplane mode. Two features use the internet, and both are off until you turn them on: voice typing downloads its speech model once, and GIF and sticker search asks KLIPY for results. Apple’s App Store handles app downloads and updates separately.',
        'The speech model is downloaded only when you tap Download, in the app’s Voice Typing settings or on its voice screen. The app, not the keyboard, then fetches the model’s four files, 28.6 MB in all, from release <code>bn-streaming-int8-1</code> of the public <a href="https://github.com/unmukto-org/obadh-speech">obadh-speech</a> repository on <code>github.com</code>. If you leave the app during the download, iOS may finish it in the background.',
        'Those requests carry no cookies, credentials, typing, audio, or user or device identifier, and their User-Agent is the fixed string <code>Obadh</code>. Each file is checked against a SHA-256 hash built into the app before it is used. GitHub, and the servers it redirects a download to, can see your IP address, the time and the file requested, and handle that under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>. Once the model is installed, voice typing makes no further requests.',
      ],
    },

    {
      heading: 'GIF and sticker search sends your search to KLIPY',
      id: 'ios-gifs-and-stickers',
      body: [
        'GIFs and stickers come from KLIPY. The feature is off until you turn on Online GIFs &amp; Stickers, in the app under GIFs &amp; Stickers or on the keyboard’s GIF panel, and it needs Full Access. While it is on, the keyboard contacts KLIPY only when you open the GIF panel: <code>api.klipy.com</code> for results, and <code>static.klipy.com</code> for the images.',
        'Each request carries the words you type into the GIF search field, if any, and a random identifier made on your iPhone or iPad for this feature, which KLIPY uses to tell one keyboard’s requests from another’s. It also carries fixed settings: the Bangladesh region and KLIPY’s strictest content filter. When you tap a GIF or sticker, the keyboard tells KLIPY which one it was and the search that found it. The rest of your typing, the text around the cursor, the app you are typing in and your learned words are never part of these requests. They carry no cookies, and nothing KLIPY returns is written to storage.',
        'A tapped GIF or sticker is copied to the clipboard on that device only, not to your other devices, and expires after ten minutes; you paste it yourself, because iOS gives a keyboard no other way to insert an image. The panel remembers up to 20 recently copied GIFs and 20 stickers. Turning the feature off deletes the identifier and that list.',
        'KLIPY receives your IP address with each request, as any server does, and handles what it receives under the <a href="https://klipy.com/support/privacy-policy">KLIPY privacy policy</a>. Obadh receives none of it. The App Store privacy label lists this as Data Not Linked to You: search history, a device identifier and product interaction, none of it used for tracking.',
      ],
    },

    {
      heading: 'Voice typing on iPhone and iPad stays on the device',
      id: 'ios-voice-typing',
      body: [
        'A keyboard extension cannot use the microphone, so the keyboard’s microphone button opens the Obadh app, and you speak there. The app uses the microphone only while its voice screen is open, and recognizes Bangla speech on the device with the downloaded model.',
        'No audio is written to storage or sent anywhere. The recognized text passes to the keyboard once, through the container the app and the keyboard share, and is deleted when the keyboard has inserted it. If it could not be inserted, the app keeps it so you can copy it, until you discard it or start another dictation.',
      ],
    },

    {
      heading: 'What Obadh keeps on Android',
      id: 'android-typing-and-storage',
      body: [
        'Android lets the active keyboard read text around the cursor so it can edit a word and offer suggestions. Obadh uses it on the device. When learning is enabled, Obadh saves Bangla words and spellings you choose to keep. To erase them, open Settings › Privacy › Delete learned words.',
        'Obadh also keeps your settings, text shortcuts, recent emoji, a keyboard photo if you choose one, and clipboard history if you use it. You can delete clipboard history in Settings › Clipboard. Obadh can read words from Android’s personal dictionary and add a word there at your request. Android cloud backup is disabled for Obadh’s app data. Uninstalling Obadh removes the data it keeps in its own storage.',
      ],
    },

    {
      heading: 'Voice typing on Android',
      id: 'android-voice-typing',
      body: [
        'Obadh requests microphone permission when you first use voice typing. It uses the microphone while you dictate, recognizes Bangla speech on the device and discards the audio when dictation ends. The recognized text goes into the field where you are typing.',
        'When you choose to download the speech model, GitHub and its download servers receive the connection details needed to serve the files, including your IP address. The request carries no audio or dictated text. To remove the files, open Settings › Voice typing › Delete speech model. <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>.',
      ],
    },

    {
      heading: 'GIFs and stickers on Android',
      id: 'android-gifs-and-stickers',
      body: [
        'Online GIFs and stickers are off until you enable them. When you browse or search, Obadh sends a random identifier for this installation and your search terms, if any, to KLIPY over HTTPS. When an app accepts a GIF or sticker you pick, Obadh tells KLIPY which item you picked and the search that found it. KLIPY also receives your IP address. Ordinary typing and learned words stay on the device.',
        'Obadh keeps up to 20 recent GIFs and 20 recent stickers as references, and up to 6 MB of preview thumbnails. To clear both, open Settings › GIFs &amp; stickers › Clear local recents &amp; thumbnails. Turning the feature off stops new requests. For information KLIPY has already received, see its <a href="https://klipy.com/support/privacy-policy">privacy policy</a>.',
      ],
    },

    {
      heading: 'On a Mac, a separate updater connects',
      id: 'mac-updates',
      body: [
        'Obadh for Mac’s input method contains no networking code. A separate app inside it, Obadh Updater, checks GitHub for releases. Automatic checks are on by default and start when you activate Obadh. After a successful check, another automatic check is not due for 24 hours. Failed checks may be retried after an hour; opening the updater or choosing Check Now can check sooner. Turn automatic checks off in Obadh Settings, under Updates. Manual checks and update downloads remain available.',
        'Checks go to GitHub’s release API. If you choose Update Now, the updater also downloads the selected release’s package from GitHub, following HTTPS redirects to its release CDN on subdomains of <code>githubusercontent.com</code>. Neither request sends your typing, learned words, cookies, account credentials, or an app-generated user or device identifier. The fixed User-Agent is <code>Obadh-Updater</code>, with no installed version or system details in that header.',
        'GitHub and the servers delivering its assets can see your source IP address, the time of the request, the requested path and HTTP headers. The package download’s path identifies the release being requested. GitHub handles this request information under its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</a>. Opening a release page in your browser uses that browser’s own cookies and settings, separately from the updater.',
        'The updater runs separately from the input method and does not receive keystrokes. It installs an update only after you choose it, macOS authorizes administrator access, and the package passes the developer-signature and Apple-notarization checks. macOS may also contact Apple for its own security checks; <a href="https://support.apple.com/en-us/102445">Apple describes those checks</a> separately from GitHub’s update traffic.',
      ],
    },

    {
      heading: 'Voice typing on a Mac downloads nothing and sends nothing',
      id: 'mac-voice-typing',
      body: [
        'From version 1.2, the input method can type what you say. Voice typing is on by default, and can be turned off in Settings or on the installer’s last screen. Being on uses nothing: the microphone is not opened, and macOS is not asked for it, until you press a voice shortcut (<kbd>Control-Option-V</kbd> unless you change it) or choose Start Voice Typing from the input menu. It works only while Obadh is the selected input source.',
        'The input method records by itself, so macOS asks for the microphone permission in its name, <span lang="bn">বাংলা (অবাধ)</span>, the first time you use voice typing, and lists it in System Settings under Privacy &amp; Security › Microphone. The microphone opens when a dictation starts and closes when it ends. During a dictation the audio is held in memory; it is erased when the dictation ends, never written to disk and never sent anywhere. The recognized words go into the field you are typing in, like typed words, and are kept nowhere else.',
        'The speech model, 28.6 MB, is the same one the iPhone and iPad app downloads. On a Mac it is inside the signed, notarized installer, so voice typing makes no request at all, and the input method still contains no networking code. There is no voice typing in password fields: macOS takes input methods out of a secure field, and Obadh also refuses while the frontmost app holds secure input.',
      ],
    },

    {
      heading: 'What the keyboards read while you type',
      id: 'what-the-keyboard-reads-while-you-type',
      body: [
        'Each keyboard uses the input needed to compose the current word. Obadh does not keep an app-by-app typing history; the local learning that remains is described in the platform sections below.',
        'On iPhone and iPad, editing a word around the cursor and offering next-word suggestions also use nearby text. That processing stays on the device. iOS does not allow a custom keyboard into a secure text field: tap a password field and the system keyboard takes over.',
      ],
    },

    {
      heading: 'Everything it keeps on your iPhone or iPad',
      id: 'on-iphone-and-ipad',
      body: [
        'The <strong>personal suggestion snapshot</strong> is a compact binary the engine exports, holding what it has learned about which words tend to follow which: counts over short runs (up to three words of context and the word that came next), plus the spelling of any word the shipped word list has no token for. It sits in the container the app and the keyboard share, at <code>Library/Application Support/ObadhKeyboard/personal-autosuggest.snapshot</code>. It is bounded in size, and it is validated on load against a fingerprint of the shipped model, so a snapshot built from a different generation of the data is discarded instead of imported.',
        'The <strong>learned-word store</strong> holds words you have typed that the built-in lexicon does not know (names, slang, brands) and any word at all, known or not, whose correction you refused, by tapping your own spelling or by pressing backspace right after a correction to put it back. It is there to stop autocorrect fixing a word you have shown it you mean. One thing it does not hold back on iPhone and iPad: a word that matches the English loanword list exactly is still written in Bangla.',
        'It does not believe you the first time. Each word accumulates evidence and is protected only once that evidence crosses a threshold, so a one-off typo cannot immunize itself. Refusing a correction protects the word at once; ordinary use takes three commits. Evidence halves after thirty days without use, so a word you have stopped typing fades out on its own. The store lives in the shared preferences under the key <code>keyboard.learnedWords</code>, holds at most 500 words, and keeps a score and a timestamp for each one.',
        'Your settings sit in the same shared preferences: typing sounds and haptics, each on its own switch, which language emoji search opens in, whether corrections may be inserted automatically (on unless you turn it off), your keyboard theme, whether voice typing is on, and when the keyboard last confirmed it had Full Access. The emoji panel remembers which skin tone you picked for a given emoji, and up to 32 recents, each with a timestamp and a use count that fades, which is how it decides what to drop.',
        'A <strong>photo theme</strong>, if you make one, keeps a resized JPEG copy of the photo you picked, with the photo’s metadata removed, in the shared container. Apple’s photo picker hands Obadh only the photo you choose, and Obadh does not ask for access to your photo library. Deleting the theme deletes its copies.',
        '<strong>GIFs and stickers</strong>, while the feature is on: the switch, the random identifier described above, and up to 20 recently copied GIFs and 20 stickers, each kept as KLIPY’s name for it, its title and the addresses of its images, not the images themselves. Turning the feature off deletes the identifier and the recents.',
        'The <strong>voice model</strong>, once downloaded, sits in the app’s own storage, outside the shared container and excluded from backups. A dictation in progress is shared with the keyboard as described above, and holds no audio.',
        'These stores are not a running transcript or a history of what you typed in each app. The personal snapshot can retain short word sequences as described above, and a dictation’s text is kept only until it is inserted or discarded.',
      ],
    },

    {
      heading: 'On a Mac it receives the keystrokes you type through it',
      id: 'why-the-mac-input-method-is-not-sandboxed',
      body: [
        'While Obadh is the active input method in a text field, it receives the keystrokes needed to compose the text. Its input method runs outside the App Sandbox, because Text Input Services will not register a sandboxed input source. What differs between one input method and the next is what happens after the keystroke, and here that is a transliteration, a lookup in a local lexicon, and forgetting.',
      ],
    },

    {
      heading: 'Settings and learned words on your Mac',
      id: 'on-mac',
      body: [
        'The macOS input method stores its settings in its own preferences domain, <code>org.unmukto.inputmethod.obadh</code>: whether the candidate bar is shown, how many suggestions it offers, whether auto-insert is on, and whether to check for updates. Four more entries record the last successful check or completed update, the last automatic-check attempt, the version currently offered when it is newer, and the last version announced in a notification. From version 1.2 the same domain also holds whether voice typing is on, its two shortcuts, and the version whose introduction to voice typing you have already been shown. These stay on the Mac.',
        'The learned-word store uses the key <code>learnedWords</code> in the same domain. Like the iPhone and iPad store, it keeps words, scores and timestamps to stop unwanted corrections. Auto-insert is on by default on every platform. On a Mac, a word it changed stays underlined until the next key, and pressing backspace then puts back what you typed and keeps that spelling from correction. The Mac download includes the spelling lexicon, the transliteration model and, from version 1.2, the speech model, but no next-word model or personal next-word snapshot.',
        'macOS also keeps update notifications and local diagnostic logs. The updater logs versions, outcomes and error details, not keystrokes. Voice typing logs when a dictation started and stopped, how long it ran and any failure, never text or audio. Obadh does not upload those logs.',
        'For testing, an administrator can create <code>/Library/Preferences/org.unmukto.inputmethod.obadh.updater.plist</code> with a different update-feed URL. Check and download requests then go to that server instead of GitHub, with the same package-verification requirements. This file is not created by a normal installation and contains no typing data. The <a href="https://github.com/unmukto-org/obadh-macos/blob/main/docs/updates.md">update documentation</a> describes how to set and remove it.',
      ],
    },

    {
      heading: 'Erase what it has learned',
      id: 'how-to-erase-what-it-has-learned',
      body: [
        'On iPhone and iPad, open the Obadh app, go to Privacy, and choose Clear Learned Words. That deletes the personal snapshot and empties the learned-word store in one action. Suggestions from the built-in lexicon are unaffected.',
        'Two things it does not reach. A keyboard still running holds its own copy of the snapshot and writes it back after the next word you commit, so switch away from the Obadh keyboard before you clear. And it leaves the emoji recents alone. Photo themes are deleted in the app’s theme settings, the voice model is removed under Voice Typing, and turning off Online GIFs &amp; Stickers deletes its identifier and recents. Searches already sent to KLIPY are covered by KLIPY’s privacy policy. Deleting the app removes its container, which takes those and everything else above with it.',
        'On a Mac, open Settings from the input source’s menu in the menu bar. Under Autocorrect a row says how many words are currently protected from correction, with a Reset button beside it that empties the whole store. That row is the only place the learning is visible or undoable, which is why the count is shown at all. It counts protected words only, and the button is greyed out when that count is zero, so a store holding nothing but words below the threshold has to be cleared from a terminal: <code>defaults delete org.unmukto.inputmethod.obadh learnedWords</code> does it.',
      ],
    },

    {
      heading: 'What Full Access is for',
      id: 'what-full-access-does-on-ios',
      body: [
        'iOS asks you to allow Full Access before a keyboard extension may play key sounds and haptic feedback, read and write the container it shares with its own app, open that app, use the network or write to the clipboard. Obadh uses it for sounds and haptics, for the settings you choose in the app and the words it learns, for voice typing, which opens the app and receives the text through the shared container, and for GIF and sticker search once you have turned it on. The switch is step three of <a href="/download/#turning-it-on">turning the keyboard on</a>, and it can be turned back off in the same place.',
        'Without it the keyboard still types. Transliteration, autocorrect and suggestions all work, because the data they need is bundled inside the extension. What you lose is key sounds and haptics, voice typing, GIFs and stickers, and everything in the shared container: the settings you chose in the app, and the words the keyboard would otherwise have learned to leave alone.',
        'Full Access is also the permission a keyboard would need to collect what you type and send it somewhere, so it deserves a careful look. The keyboard’s entitlements file lists one entitlement, the shared container. Its only network code is the GIF and sticker client, which does nothing until you turn the feature on and sends only what the section above lists. The next section says where to look.',
      ],
    },

    {
      heading: 'Checking this in the source',
      id: 'checking-this-yourself',
      body: [
        'Clone <code>obadh-ios</code>, check out the <code>v1.1</code> tag, and search the Swift sources for <code>URLSession</code>, <code>URLRequest</code> or <code>import Network</code>. In the app, the results are <code>ObadhApp/Sources/Voice/VoiceModelLibrary.swift</code>, which downloads the voice model, and <code>ObadhApp/Sources/ObadhApp.swift</code>, which hands iOS’s background-download events to it; the download addresses, file sizes and SHA-256 hashes are in <code>ObadhApp/Resources/VoiceModelCatalog.json</code>. In the keyboard, they are the GIF and sticker client in <code>Shared/Sources/Keyboard/Media</code>, where <code>KlipyAPI.swift</code> builds every request the keyboard can send, and <code>ObadhKeyboard/Sources/KeyboardViewController.swift</code>, which creates that client. <code>MediaFixtureTransport.swift</code> in the same folder is compiled only into debug builds. URLs in plist DTD declarations, comments and developer scripts are not network calls in the app.',
        'In that iOS tag, <code>Config/ObadhKeyboard.entitlements</code> lists one entitlement: the app group. The seventy-three lines of <code>Shared/Sources/Engine/PersonalAutosuggestStore.swift</code> handle the personal snapshot file. <code>Shared/Sources/Settings/LearnedWordStore.swift</code> holds the learned-word storage format: a dictionary of words, each with a score and timestamp. <code>docs/voice-typing.md</code> describes the voice pipeline and what it stores, and <code>docs/klipy.md</code> the GIF and sticker integration.',
        'For Obadh for Mac 1.2, the networking code in <code>obadh-macos</code> is in <code>Sources/Updater</code>, which the input method does not include. The release script, <code>scripts/package.sh</code>, checks the input method and installer binaries for known networking symbols, including <code>URLSession</code> and socket APIs, and rejects a build if it finds them. The same script rejects a build unless the input method alone carries the microphone entitlement and the speech model it bundles is the one its <code>manifest.json</code> describes; <code>scripts/verify-voice-model.sh</code> checks each file’s SHA-256 against that manifest on every build. Voice typing is in <code>Sources/Voice</code>. <code>docs/updates.md</code> describes the updater’s requests and verification, and <code>docs/voice-typing.md</code> what voice typing records and keeps. If you find something this page does not describe, please report it as a bug in this page.',
      ],
    },

    {
      heading: 'This website',
      id: 'what-this-website-collects',
      body: [
        'These pages are static files. They run no analytics, set no cookies, embed nothing from another domain, and load no third-party fonts or scripts; the typefaces come from this site like everything else. A page can read an existing light or dark theme preference from your browser’s local storage under <code>obadh-theme</code>; that preference is not sent to the server.',
        'The box you can type Bangla into runs the engine as WebAssembly inside your browser tab. It makes no request while you type and it sends nothing anywhere. What you type there stays in the tab and is gone when you close it.',
        'The pages sit on someone else’s server, and that server keeps the ordinary request log any web server keeps: an IP address, a timestamp, the page requested, the browser string. Obadh adds nothing on top of that, reads none of it, and has no way to connect any of it to anything you typed.',
      ],
    },

    {
      heading: 'A plan, not a feature: federated learning',
      id: 'the-federated-learning-plan',
      // A plan, not a feature, and the only mention of federated learning on the
      // site. If it is ever built, this section is rewritten before the code ships.
      body: [
        'No released version uses federated learning. Autocorrect and next-word suggestions would get better if they could learn from how people actually write, and the only version of that worth building is one where nobody’s text leaves their device. Federated learning is the approach the project intends to take: models improve from updates computed on the device, and the writing itself stays where it was written.',
        'None of it is built. There is no such code in any of the repositories today, nothing on your device is participating in anything, and there is no date. It is on this page because a plan that affects privacy should be visible before it exists, and because it comes with a condition: if it cannot be built so that no text, and nothing reconstructible into text, ever leaves the device, it does not ship. This page will describe it before the code is released.',
      ],
    },

    {
      heading: 'Where to ask, and where to correct this page',
      id: 'questions-corrections-contact',
      body: [
        'Questions about anything on this page, and corrections to it, belong in an issue on the repository they concern: <a href="https://github.com/unmukto-org/obadh_engine">obadh_engine</a>, <a href="https://github.com/unmukto-org/obadh-ios">obadh-ios</a>, <a href="https://github.com/unmukto-org/obadh-macos">obadh-macos</a>, <a href="https://github.com/unmukto-org/obadh-android">obadh-android</a>, or, for the voice typing model, <a href="https://github.com/unmukto-org/obadh-speech">obadh-speech</a>. Issues are public, so an answer given to one person is there for everyone. The <a href="/faq/">FAQ</a> answers the shorter versions of these questions, and the <a href="/contribute/">contribute page</a> says what else the project needs.',
      ],
    },
  ],
};
