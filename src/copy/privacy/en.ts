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

  Reviewed against obadh-ios main at c3a468a (version 1.1, the voice model now
  downloaded from obadh-speech), obadh-macos main at 730de85 (version 1.2 with
  voice typing, docs/voice-typing.md; updater unchanged since 8da440c), and
  obadh-android feature/voice-typing at de7b2af (version 0.3.0, Obadh's own
  recognizer in place of the hand-over to Android's voice input), using its
  docs/voice-typing.md and docs/play-store/privacy-policy-android.md. None of
  the three versions was tagged at the time of that review. Re-check each
  against its release tag before publishing.
  Keep these baselines explicit: a config version bump must not silently extend
  this policy's claims to software whose privacy behavior has not been reviewed.
*/
export const privacy: ArticleContent = {
  meta: {
    title: 'Obadh privacy: nothing you type leaves your device',
    description:
      'No typing telemetry, accounts or analytics. What each Obadh app connects to, what it keeps on your device, and how to erase it, for iPhone, iPad, Mac and Android.',
    ogImage: 'privacy.png',
    ogImageAlt: 'The Roman string ami tOmay bhalObasi above the Bangla it composes, আমি তোমায় ভালোবাসি',
  },

  eyebrow: 'Privacy',
  heading: 'Nothing you type leaves your device',
  standfirst:
    'Obadh does not send what you type to a server. Typing and suggestions run on your device, without an account, analytics or typing telemetry. What Obadh learns stays there, and you can erase it. The platform sections below explain what each released app sends and keeps.',

  // The App Store privacy link points here, so this date is part of the page.
  // It matches SITE.privacyUpdated, which is what the <time> element carries.
  updated: '1 December 2026',

  sections: [
    {
      body: [
        'A keyboard handles your messages, searches, and the words you would not say out loud. Suspicion of one is reasonable, and a privacy page is not evidence. Checking is. The sections below describe the behavior and name the files behind it.',
        'This page describes the released apps: Obadh 1.1 for iPhone and iPad, Obadh 1.2 for Mac, and Obadh 0.3.0 for Android. Linux, Windows and ChromeOS are planned; their privacy details will be described here before they are released.',
      ],
    },

    {
      heading: 'It collects nothing about you',
      id: 'what-obadh-collects',
      body: [
        'There is no account, no sign-in, no email address, no advertising identifier, no analytics SDK, no crash reporter, and no telemetry of any kind. Obadh does not know how many people use it, which is a cost the project accepts.',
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
      heading: 'On iPhone and iPad, the keyboard never connects',
      id: 'ios-networking',
      body: [
        'The Obadh keyboard extension for iPhone and iPad contains no networking code: no <code>URLSession</code>, no HTTP client and no socket calls. It makes no update checks, downloads nothing and opens no network connection, and granting Full Access does not change that. Apple’s App Store handles app downloads and updates separately.',
        'The Obadh app makes one kind of request, and only for voice typing. Voice typing is off until you turn it on in the app, and the speech model is downloaded only when you tap Download, in the app’s Voice Typing settings or on its voice screen. The app then fetches the model’s four files, 28.6 MB in all, from release <code>bn-streaming-int8-1</code> of the public <a href="https://github.com/unmukto-org/obadh-speech">obadh-speech</a> repository on <code>github.com</code>. If you leave the app during the download, iOS may finish it in the background.',
        'Those requests carry no cookies, credentials, typing, audio, or user or device identifier, and their User-Agent is the fixed string <code>Obadh</code>. Each file is checked against a SHA-256 hash built into the app before it is used. GitHub, and the servers it redirects a download to, can see your IP address, the time and the file requested, and handle that under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>. Once the model is installed, voice typing makes no further requests.',
        'The iPhone and iPad download includes the autocorrect lexicon, the transliteration model and the next-word model, so typing and suggestions work in airplane mode too.',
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
        'The speech model, 28.6 MB, is the same one the iPhone, iPad and Android apps download. On a Mac it is inside the signed, notarized installer, so voice typing makes no request at all, and the input method still contains no networking code. There is no voice typing in password fields: macOS takes input methods out of a secure field, and Obadh also refuses while the frontmost app holds secure input.',
      ],
    },

    {
      heading: 'On Android, typing stays on the phone',
      id: 'android-networking',
      body: [
        'Transliteration, corrections, next-word suggestions, emoji search and learning run on the phone, against data that ships inside the app. They work without a connection, and the keyboard does not send what you type to a server.',
        'Obadh for Android comes in two versions, and each connects only when you ask it to. Both can download the speech model for voice typing, once, from GitHub; the next section describes that. The version on GitHub can also fetch an optional swipe-typing library: if you turn on swipe typing and tap Download, Android’s download manager fetches it from GitHub, at <code>raw.githubusercontent.com</code>. That version has no GIF or sticker search. The Google Play version, which is being prepared, leaves the swipe download out.',
        'The Google Play version also connects to one service, and only after you turn it on: KLIPY, for GIF and sticker search. The first time you open GIFs or stickers, Obadh asks before enabling it, and you can turn it off again in Settings, under GIFs &amp; stickers. With it on, the words you type into the GIF or sticker search box, and a note of which item you sent, go to KLIPY’s API with a random identifier created for this installation. Ordinary typing, the text around the cursor, the app you are typing into, your clipboard and your learned words are never part of those requests. GIF and sticker search is not available in password fields or in incognito mode. There, and in any field that takes no images, the two controls are dimmed, and tapping one says why instead of opening the picker.',
        'KLIPY receives your IP address with each request, as any server does, and handles it under the <a href="https://klipy.com/support/privacy-policy">KLIPY privacy policy</a>. Obadh has no server of its own and receives none of this.',
      ],
    },

    {
      heading: 'Voice typing on Android listens on the phone and nowhere else',
      id: 'android-voice-typing',
      body: [
        'From version 0.3.0, voice typing on Android is Obadh’s own. The keyboard records and recognizes Bangla speech on the phone, with the same model as the iPhone, iPad and Mac apps. The audio is not stored, not sent to Obadh, and not sent to anyone else.',
        'The microphone is open only while you dictate: from the moment you tap the microphone on the keyboard’s toolbar until you stop, type, cancel, leave the field, or eight seconds pass without a voice. Android shows its microphone indicator for that time. During a dictation the audio is held in memory, and it is erased when the dictation ends. The words become text in the field you are typing in, like typed words, and are kept nowhere else. Voice typing never starts in a password field.',
        'The speech model, 28.6 MB, is not part of the app. The first time you tap the microphone, Obadh opens its Voice typing screen, where Download fetches the model’s four files from release <code>bn-streaming-int8-1</code> of the public <a href="https://github.com/unmukto-org/obadh-speech">obadh-speech</a> repository on <code>github.com</code>. The download runs in the app, not in the keyboard. Each file is checked against a SHA-256 hash compiled into the app before it is used, and a file that does not match is deleted.',
        'Those requests carry nothing you typed or said and no user or device identifier, and their User-Agent is the fixed string <code>Obadh-Android</code>. GitHub, and the servers it redirects a download to, can see your IP address, the time and the file requested, and handle that under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>. Once the model is installed, voice typing makes no further requests. The same screen has Delete speech model.',
        'Android asks for the microphone permission the first time you use voice typing. If you never use it, Obadh never asks.',
      ],
    },

    {
      heading: 'What the keyboards read while you type',
      id: 'what-the-keyboard-reads-while-you-type',
      body: [
        'Each keyboard uses the input needed to compose the current word. Obadh does not keep an app-by-app typing history; the local learning that remains is described in the platform sections below.',
        'On iPhone and iPad, editing a word around the cursor and offering next-word suggestions also use nearby text. That processing stays on the device. iOS does not allow a custom keyboard into a secure text field: tap a password field and the system keyboard takes over.',
        'Android gives the active keyboard the keys you press, and lets it read the text around the cursor to edit the current word and suggest the next one. Obadh uses them for that, on the phone. Android shows a warning for every keyboard you turn on, because any keyboard could collect what you type; it is the same warning for every keyboard and does not mean Obadh does. Learning, clipboard history and GIF search are off in password fields and when an app asks for incognito typing. Voice typing is off in password fields.',
      ],
    },

    {
      heading: 'Everything it keeps on your iPhone, in one list',
      id: 'on-iphone-and-ipad',
      body: [
        'The <strong>personal suggestion snapshot</strong> is a compact binary the engine exports, holding what it has learned about which words tend to follow which: counts over short runs (up to three words of context and the word that came next), plus the spelling of any word the shipped word list has no token for. It sits in the container the app and the keyboard share, at <code>Library/Application Support/ObadhKeyboard/personal-autosuggest.snapshot</code>. It is bounded in size, and it is validated on load against a fingerprint of the shipped model, so a snapshot built from a different generation of the data is discarded instead of imported.',
        'The <strong>learned-word store</strong> holds words you have typed that the built-in lexicon does not know (names, slang, brands) and any word at all, known or not, whose correction you refused, by tapping your own spelling or by pressing backspace right after a correction to put it back. It is there to stop autocorrect fixing a word you have shown it you mean. One thing it does not hold back on iPhone and iPad: a word that matches the English loanword list exactly is still written in Bangla.',
        'It does not believe you the first time. Each word accumulates evidence and is protected only once that evidence crosses a threshold, so a one-off typo cannot immunize itself. Refusing a correction protects the word at once; ordinary use takes three commits. Evidence halves after thirty days without use, so a word you have stopped typing fades out on its own. The store lives in the shared preferences under the key <code>keyboard.learnedWords</code>, holds at most 500 words, and keeps a score and a timestamp for each one.',
        'Your settings sit in the same shared preferences: typing sounds and haptics, each on its own switch, which language emoji search opens in, whether corrections may be inserted automatically (on unless you turn it off), your keyboard theme, whether voice typing is on, and when the keyboard last confirmed it had Full Access. The emoji panel remembers which skin tone you picked for a given emoji, and up to 32 recents, each with a timestamp and a use count that fades, which is how it decides what to drop.',
        'A <strong>photo theme</strong>, if you make one, keeps a resized JPEG copy of the photo you picked, with the photo’s metadata removed, in the shared container. Apple’s photo picker hands Obadh only the photo you choose, and Obadh does not ask for access to your photo library. Deleting the theme deletes its copies.',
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
      heading: 'Everything it keeps on your Android phone',
      id: 'on-android',
      body: [
        'All of this sits in the app’s private storage. Android backup is turned off for Obadh, so none of it is copied to a cloud backup.',
        '<strong>Learned words and personal suggestions</strong>: words you use that the built-in lexicon does not know, spellings you kept by tapping them or by pressing backspace right after a correction, and short word sequences for next-word suggestions. Turn learning off under Corrections &amp; suggestions. <strong>Clipboard history</strong>, if you leave it on: text you copy while Obadh is the keyboard, up to a fixed number of items. It skips password fields, incognito mode and anything an app marks as sensitive.',
        '<strong>Text shortcuts</strong> you create, <strong>recent emoji</strong> and the skin tone you chose for each. <strong>A keyboard photo</strong>, if you choose one: a resized copy of the picture you picked through Android’s photo picker. Obadh does not ask for access to your photo library. <strong>The speech model</strong> for voice typing, if you downloaded it: the same files for everyone, holding nothing about you. No audio and no dictated text is kept. <strong>Your settings</strong>, and the stars from the typing lessons.',
        'In the Google Play version, Obadh keeps up to 20 recently sent GIFs and 20 recently sent stickers, as references (not the files), and a small cache of preview thumbnails (at most 64 files and 6 MiB, removed after 7 days without use). The animations you send are fetched fresh each time, held in memory only long enough for the receiving app to read them, and never written to storage.',
        'Obadh also reads Android’s personal dictionary, the one other keyboards on the phone share, to suggest English words you have added there, and can add words to it when you ask.',
      ],
    },

    {
      heading: 'Erase what it has learned',
      id: 'how-to-erase-what-it-has-learned',
      body: [
        'On iPhone and iPad, open the Obadh app, go to Privacy, and choose Clear Learned Words. That deletes the personal snapshot and empties the learned-word store in one action. Suggestions from the built-in lexicon are unaffected, because they were never yours in the first place.',
        'Two things it does not reach. A keyboard still running holds its own copy of the snapshot and writes it back after the next word you commit, so switch away from the Obadh keyboard before you clear. And it leaves the emoji recents alone. Photo themes are deleted in the app’s theme settings, and the voice model is removed under Voice Typing. Deleting the app removes its container, which takes those and everything else above with it.',
        'On a Mac, open Settings from the input source’s menu in the menu bar. Under Autocorrect a row says how many words are currently protected from correction, with a Reset button beside it that empties the whole store. That row is the only place the learning is visible or undoable, which is why the count is shown at all. It counts protected words only, and the button is greyed out when that count is zero, so a store holding nothing but words below the threshold has to be cleared from a terminal: <code>defaults delete org.unmukto.inputmethod.obadh learnedWords</code> does it.',
        'On Android, Settings › Privacy › Delete learned words removes learned words and personal suggestions; the built-in suggestions stay. Settings › Clipboard › Delete clipboard history removes saved clipboard items, Settings › Voice typing › Delete speech model removes the speech model, and in the Google Play version Settings › GIFs &amp; stickers › Clear local recents &amp; thumbnails removes media recents and the preview cache. Uninstalling Obadh removes everything above. Obadh holds no copy of any of this anywhere else, so there is nothing to request from the project. Searches already sent to KLIPY are covered by KLIPY’s policy.',
      ],
    },

    {
      heading: 'Full Access gets you sounds, haptics, voice typing and your own settings',
      id: 'what-full-access-does-on-ios',
      body: [
        'iOS asks you to allow Full Access before a keyboard extension may do what Obadh needs it for: play key sounds and haptic feedback, read and write the container it shares with its own app, and open that app to start voice typing. The switch is step three of <a href="/download/#turning-it-on">turning the keyboard on</a>, and it can be turned back off in the same place.',
        'Without it the keyboard still types. Transliteration, autocorrect and suggestions all work, because the data they need is bundled inside the extension. What you lose is the key sounds and the haptics, voice typing, and everything in the shared container the extension cannot reach without it: the settings you chose in the app, and the words the keyboard would otherwise have learned to leave alone.',
        'Being wary of the prompt is fair, because Full Access is exactly the permission a keyboard would need in order to collect what you type and ship it somewhere. What it does not do is give Obadh something to send: the keyboard’s entitlements file lists exactly one entitlement, which is the shared container, and the keyboard contains no code that opens a connection. The app’s one request, the voice model download, does not involve the keyboard. Do not take a toggle’s word for that. Checking it takes a few minutes, and the next sections say how.',
      ],
    },

    {
      heading: 'Android permissions',
      id: 'android-permissions',
      body: [
        '<strong>Internet</strong> and <strong>network state</strong>: the speech model download in both versions, the optional swipe-library download in the GitHub version, and GIF and sticker search in the Google Play version, each after you ask for it. <strong>Microphone</strong>: voice typing, only while you dictate; Android asks the first time you use it. <strong>Vibrate</strong>: key-press haptics. <strong>Read and write the user dictionary</strong>: Android’s shared personal dictionary, above. <strong>Run at startup</strong>: so the keyboard’s spell checker and dictionaries are ready after a restart.',
        '<strong>Foreground service</strong> and <strong>wake lock</strong> are declared by the Android Jetpack WorkManager library, which Obadh uses for short background tasks. Obadh does not run a foreground service. There is no location, contacts, camera or photo-library permission, no advertising identifier and no analytics or crash-reporting SDK.',
      ],
    },

    {
      heading: 'Check every line of this yourself',
      id: 'checking-this-yourself',
      body: [
        'Clone <code>obadh-ios</code> and check out the released <code>v1.1</code> tag, then search the Swift sources for <code>URLSession</code>, <code>URLRequest</code> or <code>import Network</code>. Every result is in two files of the app: <code>ObadhApp/Sources/Voice/VoiceModelLibrary.swift</code>, which downloads the voice model, and <code>ObadhApp/Sources/ObadhApp.swift</code>, which hands iOS’s background-download events to it. Neither is part of the keyboard extension, whose sources are listed under <code>ObadhKeyboard</code> in <code>project.yml</code>. The download addresses, which point at the <code>obadh-speech</code> release, the file sizes and the SHA-256 hashes are in <code>ObadhApp/Resources/VoiceModelCatalog.json</code>. URLs in plist DTD declarations, comments and developer scripts are not network calls in the app.',
        'In that iOS tag, <code>Config/ObadhKeyboard.entitlements</code> lists one entitlement: the app group. The seventy-three lines of <code>Shared/Sources/Engine/PersonalAutosuggestStore.swift</code> handle the personal snapshot file. <code>Shared/Sources/Settings/LearnedWordStore.swift</code> holds the learned-word storage format: a dictionary of words, each with a score and timestamp. <code>docs/voice-typing.md</code> describes the voice pipeline and what it stores.',
        'For Obadh for Mac 1.2, the networking code in <code>obadh-macos</code> is in <code>Sources/Updater</code>, which the input method does not include. The release script, <code>scripts/package.sh</code>, checks the input method and installer binaries for known networking symbols, including <code>URLSession</code> and socket APIs, and rejects a build if it finds them. The same script rejects a build unless the input method alone carries the microphone entitlement and the speech model it bundles is the one its <code>manifest.json</code> describes; <code>scripts/verify-voice-model.sh</code> checks each file’s SHA-256 against that manifest on every build. Voice typing is in <code>Sources/Voice</code>. <code>docs/updates.md</code> describes the updater’s requests and verification, and <code>docs/voice-typing.md</code> what voice typing records and keeps.',
        'In <code>obadh-android</code> at the released tag, <code>app/src/main/kotlin/org/unmukto/obadh/media/KlipyClient.kt</code> makes the KLIPY requests, and only a build given a KLIPY key can make them; <code>app/src/main/kotlin/org/unmukto/obadh/swipe/SwipeDownloads.kt</code> holds the swipe-library download, which Google Play builds leave out. In <code>app/src/main/kotlin/org/unmukto/obadh/voice/</code>, <code>VoiceModel.kt</code> holds the speech model’s download and the hashes it is checked against, <code>VoiceCapture.kt</code> is the only code that opens the microphone, and <code>VoiceAudioRing.kt</code> is the only place audio is held. <code>AndroidManifest.xml</code> in <code>app/</code> and <code>integration/heliboard/</code> lists the permissions above. If you find something this page does not describe, reporting it as a bug in this page is welcome.',
      ],
    },

    {
      heading: 'This site has no analytics either',
      id: 'what-this-website-collects',
      body: [
        'These pages are static files. They run no analytics, set no cookies, embed nothing from another domain, and load no third-party fonts or scripts; the typefaces come from this site like everything else. A page can read an existing light or dark theme preference from your browser’s local storage under <code>obadh-theme</code>; that preference is not sent to the server.',
        'The box you can type Bangla into runs the engine as WebAssembly inside your browser tab. It makes no request while you type and it sends nothing anywhere. What you type there stays in the tab and is gone when you close it.',
        'The pages sit on someone else’s server, and that server keeps the ordinary request log any web server keeps: an IP address, a timestamp, the page requested, the browser string. Obadh adds nothing on top of that, reads none of it, and has no way to connect any of it to anything you typed.',
      ],
    },

    {
      heading: 'Your writing stays here, even if suggestions learn from everyone',
      id: 'the-federated-learning-plan',
      // A plan, not a feature, and the only mention of federated learning on the
      // site. If it is ever built, this section is rewritten before the code ships.
      body: [
        'Autocorrect and next-word suggestions would get better if they could learn from how people actually write, and the only version of that worth building is one where nobody’s text leaves their device. Federated learning is the approach the project intends to take: models improve from updates computed on the device, and the writing itself stays where it was written.',
        'None of it is built. There is no such code in any of the repositories today, nothing on your device is participating in anything, and there is no date. It is on this page because a plan that affects privacy should be visible before it exists, and because it comes with a condition: if it cannot be built so that no text, and nothing reconstructible into text, ever leaves the device, it does not ship. This page will describe it before the code is released.',
      ],
    },

    {
      heading: 'Where to ask, and where to correct this page',
      id: 'questions-corrections-contact',
      body: [
        'Questions about anything on this page, and corrections to it, belong in an issue on the repository they concern: <a href="https://github.com/unmukto-org/obadh_engine">obadh_engine</a>, <a href="https://github.com/unmukto-org/obadh-ios">obadh-ios</a>, <a href="https://github.com/unmukto-org/obadh-macos">obadh-macos</a>, <a href="https://github.com/unmukto-org/obadh-android">obadh-android</a>, or, for the voice typing model, <a href="https://github.com/unmukto-org/obadh-speech">obadh-speech</a>. Issues are public, which is the point: a privacy answer given in private helps one person. The <a href="/faq/">FAQ</a> answers the shorter versions of these questions, and the <a href="/contribute/">contribute page</a> says what else the project needs.',
      ],
    },
  ],
};
