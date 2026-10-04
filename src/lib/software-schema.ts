import { LINKS, SITE, absoluteUrl } from '../config';

/** Keep each released app's platform, version and download address together. */
export function softwareApplication(platform: 'macos' | 'ios') {
  const mac = platform === 'macos';
  const route = mac ? '/bangla-keyboard-for-mac/' : '/bangla-keyboard-for-iphone-ipad/';
  return {
    '@type': 'SoftwareApplication',
    '@id': absoluteUrl(`/download/#${platform}`),
    name: mac ? 'Obadh for Mac' : 'Obadh for iPhone and iPad',
    alternateName: 'অবাধ',
    url: absoluteUrl(route),
    description: mac
      ? 'A free phonetic Bangla keyboard for macOS, with offline transliteration and spelling suggestions.'
      : 'A free Bangla keyboard for iPhone and iPad, with phonetic typing, offline corrections and word suggestions.',
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'Bangla keyboard',
    operatingSystem: mac
      ? `macOS ${SITE.minOS.macos} or later`
      : `iOS ${SITE.minOS.ios} or later, iPadOS ${SITE.minOS.ios} or later`,
    softwareVersion: mac ? SITE.versions.macos : SITE.versions.ios,
    downloadUrl: mac ? LINKS.macDmg : LINKS.appStore,
    sameAs: mac ? LINKS.github.macos : LINKS.appStore,
    image: absoluteUrl('/icons/app-512.png'),
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    inLanguage: ['bn', 'en'],
    author: { '@id': absoluteUrl('/#unmukto') },
  };
}
