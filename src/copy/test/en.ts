import type { TestContent } from '../types';

/*
  Written for someone holding a phone with a link a friend sent. A screen is
  one heading, one line and one button; whatever else a person might need is
  in `hint`, which stays folded until they ask for it.
*/
export const test: TestContent = {
  meta: {
    title: 'Test Obadh on Android',
    description: 'Join the Obadh for Android test on Google Play in three steps, and help Obadh go public.',
  },

  heading: 'Test Obadh on Android',
  count: 'Step {n} of {total}',
  back: 'Back',

  steps: [
    {
      heading: 'Join the tester group',
      line: 'Tap Join group there. Then press Back to come back here.',
      lineComputer: 'Click Join group there, then come back to this tab.',
      button: 'Join the group',
      hint: {
        ask: 'Which account?',
        answer:
          'Open Play Store and tap your profile picture to see the account. Switch to it on the group page, then tap Join group. If Google asks again, tap Join group once more.',
      },
    },
    {
      heading: 'Become a tester',
      line: 'Tap Become a tester there. Then press Back to come back here.',
      lineComputer: 'Click Become a tester there, then come back to this tab.',
      button: 'Become a tester',
      hint: {
        ask: 'Google Play shows an error?',
        answer:
          'Go back a step and check that you joined the group with the account your Play Store uses. Then wait a few minutes and try again.',
      },
    },
    {
      heading: 'Install Obadh',
      line: 'Tap Install, then open Obadh. It shows you how to turn the keyboard on.',
      lineComputer: 'Click Install and choose your phone. Then open Obadh on the phone.',
      button: 'Install from Google Play',
      hint: {
        ask: 'Not on Google Play yet?',
        answer:
          'Google Play can take up to an hour to offer Obadh to a new tester. If it says the app is not available, come back here later and try again.',
      },
    },
  ],

  finished: {
    heading: 'You’re in',
    line: 'Help Obadh go public: keep it installed for 14 days.',
    hint: {
      ask: 'How does that help?',
      answer:
        'Google Play makes a new app public only after at least 12 testers have stayed in its test for 14 days in a row. Sharing Obadh brings in more testers.',
    },
    retry: {
      ask: 'Couldn’t install?',
      answer: [
        'Google Play can take up to an hour to offer Obadh to a new tester. Come back to {address} later and tap Try again.',
        'Still not there? In Play Store, tap your profile picture: it must be the account you used in these steps. Then open Settings\u00a0› Apps\u00a0› Google Play Store\u00a0› Storage and tap Clear cache.',
      ],
      button: 'Try again',
    },
    share: { button: 'Share Obadh', copied: 'Link copied' },
    feedback: { discord: 'Talk on Discord', github: 'Report on GitHub' },
  },

  computer: {
    heading: 'Open this on your Android phone',
    qrLabel: 'QR code for this page',
    here: 'Continue on this computer',
    phone: 'Show the QR code',
  },

  apple: {
    heading: 'This test is for Android',
    line: 'On iPhone and iPad, Obadh is on the App Store.',
    button: 'Open the App Store',
  },

  browser: {
    heading: 'Open this in Chrome',
    line: 'Chrome already has your Google account, which the next steps need.',
    button: 'Open in Chrome',
    here: 'Continue in this browser',
    hint: {
      ask: 'Nothing happened?',
      answer: 'Tap the ⋮ menu at the top and choose Open in Chrome or Open in browser.',
    },
  },
};
