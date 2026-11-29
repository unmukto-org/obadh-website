import { LINKS, SITE, absoluteUrl } from '../config';
import { licenseUrl } from './licenses';

export type ReleasedPlatform = 'macos' | 'ios' | 'android';

/**
 * Keep each released app's platform, version and download address together.
 * Each app is described on its own, so one never inherits another's version,
 * system requirement or license.
 */
const APPS = {
  ios: {
    name: 'Obadh for iPhone and iPad',
    route: '/bangla-keyboard-for-iphone-ipad/',
    description:
      'A free Bangla keyboard for iPhone and iPad, with phonetic typing, offline corrections and word suggestions.',
    operatingSystem: `iOS ${SITE.minOS.ios} or later, iPadOS ${SITE.minOS.ios} or later`,
    softwareVersion: SITE.versions.ios,
    downloadUrl: LINKS.appStore,
    sameAs: LINKS.appStore,
  },
  macos: {
    name: 'Obadh for Mac',
    route: '/bangla-keyboard-for-mac/',
    description:
      'A free phonetic Bangla keyboard for macOS, with offline transliteration and spelling suggestions.',
    operatingSystem: `macOS ${SITE.minOS.macos} or later`,
    softwareVersion: SITE.versions.macos,
    downloadUrl: LINKS.macDmg,
    sameAs: LINKS.github.macos,
  },
  /* No platform page yet, so the app's page is the download list. The APK is
     on GitHub; the Google Play listing replaces it here once it is live. */
  android: {
    name: 'Obadh for Android',
    route: '/download/',
    description:
      'A free Bangla keyboard for Android phones and tablets, with phonetic typing, offline corrections and word suggestions.',
    operatingSystem: `Android ${SITE.minOS.android} or later`,
    softwareVersion: SITE.versions.android,
    downloadUrl: LINKS.androidReleases,
    sameAs: LINKS.github.android,
  },
} as const;

export function softwareApplication(platform: ReleasedPlatform) {
  const app = APPS[platform];
  return {
    '@type': 'SoftwareApplication',
    '@id': absoluteUrl(`/download/#${platform}`),
    name: app.name,
    alternateName: 'অবাধ',
    url: absoluteUrl(app.route),
    description: app.description,
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'Bangla keyboard',
    operatingSystem: app.operatingSystem,
    softwareVersion: app.softwareVersion,
    downloadUrl: app.downloadUrl,
    sameAs: app.sameAs,
    image: absoluteUrl('/icons/app-512.png'),
    isAccessibleForFree: true,
    license: licenseUrl(platform),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    inLanguage: ['bn', 'en'],
    author: { '@id': absoluteUrl('/#unmukto') },
  };
}
