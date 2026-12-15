/**
 * Everything about this site that a maintainer might need to change without
 * touching a component. Placeholders are marked TODO and listed in README.md.
 */

/** Canonical origin. Override at build time: `SITE_URL=https://obadh.io npm run build`. */
export const SITE_URL = (
  import.meta.env.SITE_URL ?? process.env.SITE_URL ?? 'https://obadh.unmukto.org'
).replace(/\/$/, '');

export const LOCALES = ['en', 'bn'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** BCP-47 tags, for `<html lang>` and hreflang. */
export const LOCALE_TAG: Record<Locale, string> = { en: 'en', bn: 'bn' };

export const LOCALE_NAME: Record<Locale, string> = { en: 'English', bn: 'বাংলা' };

/**
 * The languages this site publishes, as opposed to the ones it has copy for.
 *
 * Bangla is switched off for now. Its copy is kept and still type-checked, but
 * no /bn/ page is built, nothing links to one, and no page claims a Bangla
 * alternate: an hreflang pointing at a page that does not exist is worse than
 * none, because a crawler follows it.
 *
 * To turn it back on, do both:
 *   1. add 'bn' here
 *   2. rename src/pages/_bn back to src/pages/bn (Astro skips a folder whose
 *      name starts with an underscore, which is what keeps it unbuilt)
 *
 * scripts/verify-seo.mjs reads the built site and fails if those two disagree,
 * in either direction, so a half-done switch cannot ship.
 */
export const PUBLISHED_LOCALES: readonly Locale[] = ['en'];

/** More than one language is live, so pages name each other as alternates. */
export const MULTILINGUAL = PUBLISHED_LOCALES.length > 1;

export const SITE = {
  name: 'Obadh',
  nameBn: 'অবাধ',
  /** Shipped inside the iOS app. Do not paraphrase it. */
  tagline: 'ভাষা হোক আরও উন্মুক্ত',
  /*
    The project is the collective's, and the site never names an individual.
    Unmukto is also the parent of this domain: obadh.unmukto.org.
  */
  author: 'Unmukto',
  authorUrl: 'https://unmukto.org',
  /**
   * One license per released piece, from each repository's LICENSE file. Every
   * license sentence on the site reads these, so a change is made here once.
   * The meaning of each one, in both languages, is in src/lib/licenses.ts.
   */
  licenses: {
    engine: 'MIT',
    ios: 'MPL-2.0',
    macos: 'MPL-2.0',
    android: 'GPL-3.0-only',
    /* obadh-speech: its code, and the voice typing model it builds, an int8
       build of Alpha Cephei's Vosk small streaming bn 0.60. Both Apache-2.0. */
    speech: 'Apache-2.0',
  },
  /**
   * Keep in step with the repos. `engine` is the published engine: the crate,
   * the npm package (the one in package.json, which runs the typing box; the
   * audit fails when the two differ) and the playground. It is not what the
   * released apps run: iPhone and iPad 1.1 are on engine 0.12.0 and Mac 1.2 on
   * 0.11.0, in each app's rust/ObadhBridge/Cargo.toml at its release tag.
   */
  versions: {
    engine: '1.1.0',
    ios: '1.1',
    macos: '1.2',
  },
  /** Machine-readable date behind the privacy page's "last updated" line. */
  privacyUpdated: '2026-12-13',
  /**
   * Deployment targets: each Apple app's project.yml, and minSdk 26 in
   * obadh-android's app/build.gradle.kts, which is Android 8.0.
   */
  minOS: {
    ios: '18',
    macos: '15',
  },
} as const;

export const LINKS = {
  appStore: 'https://apps.apple.com/us/app/obadh/id6814609423',
  /* Always the newest release: GitHub resolves /releases/latest/download/ to
     the release marked latest, and the asset is named Obadh.dmg in every
     release, so this never needs editing when a version ships. */
  macDmg: 'https://github.com/unmukto-org/obadh-macos/releases/latest/download/Obadh.dmg',
  macReleases: 'https://github.com/unmukto-org/obadh-macos/releases',
  /* Community support. Checked against Discord's invite endpoint on
     2026-09-21: it resolves to the Obadh server and expires_at is null, so it
     does not lapse the way a default seven-day invite would. */
  discord: 'https://discord.gg/DHFxV8dzCy',
  /* The engine's playground has its own domain, deployed from the engine
     repository. This site's /playground/ redirects there (astro.config.mjs). */
  playground: 'https://obadh.im/',
  github: {
    org: 'https://github.com/unmukto-org',
    engine: 'https://github.com/unmukto-org/obadh_engine',
    ios: 'https://github.com/unmukto-org/obadh-ios',
    macos: 'https://github.com/unmukto-org/obadh-macos',
    android: 'https://github.com/unmukto-org/obadh-android',
    /* The voice typing model: iOS and Android download it from this
       repository's release bn-streaming-int8-1, and the Mac installer bundles
       the same files. */
    speech: 'https://github.com/unmukto-org/obadh-speech',
    /* obadh-lm, the word language model: the code that trains and exports it. */
    lm: 'https://github.com/unmukto-org/obadh-lm',
    website: 'https://github.com/unmukto-org/obadh-website',
  },
  /* The closed test on Google Play that /test/ walks through. Play Console's
     Alpha track takes its testers from the Google Group, so joining the group
     is what lets an account become a tester. */
  androidTest: {
    group: 'https://groups.google.com/g/obadh-android-testers',
    optIn: 'https://play.google.com/apps/testing/org.unmukto.obadh',
    play: 'https://play.google.com/store/apps/details?id=org.unmukto.obadh',
    issues: 'https://github.com/unmukto-org/obadh-android/issues',
  },
  crate: 'https://crates.io/crates/obadh_engine',
  docsRs: 'https://docs.rs/obadh_engine',
  npm: 'https://www.npmjs.com/package/obadh-engine',
  /* The model files, pinned by commit and SHA-256 in the engine's models.lock.
     The two dataset repositories on GitHub that held them before engine 1.0
     were archived on 2026-12-10 and are not linked from the site. */
  models: {
    engine: 'https://huggingface.co/unmukto/obadh_engine',
    lm: 'https://huggingface.co/unmukto/obadh-lm',
  },
} as const;

/** Marks a link whose target does not exist yet, so the UI can say so honestly. */
export const PLACEHOLDER_LINKS = new Set<string>();

/** Page paths, without locale prefix and always trailing-slashed. */
export const ROUTES = [
  '/',
  '/download/',
  '/bangla-keyboard-for-mac/',
  '/bangla-keyboard-for-iphone-ipad/',
  '/guide/',
  '/developers/',
  '/about/',
  '/faq/',
  '/contribute/',
  '/privacy/',
] as const;
export type Route = (typeof ROUTES)[number];

/** `/about/` in English, `/bn/about/` in Bangla. */
export function localizedPath(route: string, locale: Locale): string {
  const clean = route.startsWith('/') ? route : `/${route}`;
  if (locale === DEFAULT_LOCALE) return clean;
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Strips the locale prefix off a pathname, so the language switcher can stay on the page. */
export function routeFromPath(pathname: string): string {
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;
  for (const locale of LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    if (withSlash === `/${locale}/`) return '/';
    if (withSlash.startsWith(`/${locale}/`)) return withSlash.slice(`/${locale}`.length);
  }
  return withSlash;
}

export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split('/').filter(Boolean)[0];
  return (LOCALES as readonly string[]).includes(segment ?? '') ? (segment as Locale) : DEFAULT_LOCALE;
}
