import type { TestContent } from '../types';

/*
  Written for someone holding a phone with a link a friend sent. Every step is
  the tap they make next and nothing else; the reasons live in `help`, folded
  away, for the few who get stuck.
*/
export const test: TestContent = {
  meta: {
    title: 'Test Obadh on Android',
    description: 'Join the Obadh for Android test on Google Play in three steps.',
  },

  eyebrow: 'Android',
  heading: 'Test Obadh on Android',
  standfirst: 'Obadh for Android is in a closed test on Google Play. Join in three steps.',

  elsewhere: {
    heading: 'Open this page on your Android phone',
    body: 'Scan it with the phone’s camera, so every step uses the Google account your Play Store is signed in to.',
    or: 'Or continue here with that same account.',
  },

  apple: 'This test is for Android. On iPhone and iPad, Obadh is on the <a class="link" href="{appStore}">App Store</a>.',

  steps: [
    {
      heading: 'Join the tester group',
      body: 'Tap <b>Join group</b> on the page that opens.',
      button: 'Join the group',
      note: 'Use the Google account your Play Store is signed in to.',
    },
    {
      heading: 'Become a tester',
      body: 'Tap <b>Become a tester</b>.',
      button: 'Open the test on Google Play',
    },
    {
      heading: 'Install Obadh',
      body: 'Install it, then open it. Obadh shows you how to turn the keyboard on.',
      button: 'Install from Google Play',
    },
  ],

  done: 'Done',

  stay: {
    heading: 'Stay for 14 days',
    body: 'Google Play makes a new app public only after at least 12 testers have stayed in its test for 14 days in a row. Keep Obadh installed until then.',
  },

  feedback: {
    heading: 'Tell us what you find',
    discord: 'Talk on Discord',
    github: 'Report on GitHub',
  },

  share: {
    body: 'Know someone who writes Bangla on Android?',
    button: 'Share this page',
    copied: 'Link copied',
  },

  help: {
    heading: 'Stuck?',
    items: [
      {
        question: 'More than one Google account on your phone',
        answer:
          'Open Play Store and tap your profile picture to see which account it uses. On the group page, switch to that account with the picture at the top before you join.',
      },
      {
        question: 'Google Play says you are not a tester, or the app is not available',
        answer:
          'Check that steps 1 and 2 used the same account, then wait a few minutes and reload. Google Play takes a little while to add a new tester.',
      },
    ],
  },
};
