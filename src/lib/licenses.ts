import { SITE } from '../config';

/** SPDX identifiers the site knows how to describe. */
export type LicenseId = 'MIT' | 'MPL-2.0' | 'GPL-3.0-only' | 'Apache-2.0';

/**
 * The name a reader sees, the license text, and what it means in practice, in
 * one plain sentence per language. A sentence here is the whole explanation:
 * pages say which license a piece carries and quote this, nothing more.
 */
export const LICENSE_INFO: Record<
  LicenseId,
  /** `bn` is markup: it goes only into fields rendered with `set:html`. */
  { name: string; url: string; meaning: { en: string; bn: string } }
> = {
  MIT: {
    name: 'MIT',
    url: 'https://opensource.org/licenses/MIT',
    meaning: {
      en: 'you may use, change and ship it for anything, including closed and paid products, as long as the copyright notice goes with it.',
      bn: 'যেকোনো কাজে এটি ব্যবহার করা, বদলানো আর ছাড়া যায়, বন্ধ সোর্সের বা পয়সার পণ্যেও, শুধু কপিরাইট নোটিশটি সঙ্গে রাখতে হয়।',
    },
  },
  'MPL-2.0': {
    name: 'MPL-2.0',
    url: 'https://www.mozilla.org/en-US/MPL/2.0/',
    meaning: {
      en: 'you may use, change and ship it, including in closed products, but changes to Obadh’s own files stay MPL-2.0 and their source must be offered.',
      bn: 'এটি ব্যবহার করা, বদলানো আর ছাড়া যায়, বন্ধ সোর্সের পণ্যেও, তবে অবাধের নিজের ফাইলে করা বদল <span class="latin" lang="en">MPL-2.0</span>-ই থাকে, আর সেগুলোর সোর্স দিতে হয়।',
    },
  },
  'Apache-2.0': {
    name: 'Apache-2.0',
    url: 'https://www.apache.org/licenses/LICENSE-2.0',
    meaning: {
      en: 'you may use, change and ship it for anything, including closed and paid products, as long as the license and its notices go with it and changed files say they were changed.',
      bn: 'যেকোনো কাজে এটি ব্যবহার করা, বদলানো আর ছাড়া যায়, বন্ধ সোর্সের বা পয়সার পণ্যেও, শুধু লাইসেন্স আর তার নোটিশগুলো সঙ্গে রাখতে হয়, আর বদলানো ফাইলে বদলের কথা লিখে দিতে হয়।',
    },
  },
  'GPL-3.0-only': {
    name: 'GPL-3.0',
    url: 'https://www.gnu.org/licenses/gpl-3.0.html',
    meaning: {
      en: 'you may use, change and ship it, but anything you distribute that is built from it must also be GPL-3.0 and come with its source.',
      bn: 'এটি ব্যবহার করা, বদলানো আর ছাড়া যায়, তবে এ থেকে বানিয়ে যা বিলোবেন তাও <span class="latin" lang="en">GPL-3.0</span> হতে হবে, আর সঙ্গে দিতে হবে তার সোর্স।',
    },
  },
};

type Piece = keyof typeof SITE.licenses;

/** The license name a piece carries, as a reader sees it: `MPL-2.0`, `GPL-3.0`. */
export function licenseName(piece: Piece): string {
  return LICENSE_INFO[SITE.licenses[piece]].name;
}

/** The same name wrapped for a Bangla `set:html` field (GLOSSARY.bn.md §3). */
export function licenseNameBn(piece: Piece): string {
  return `<span class="latin" lang="en">${licenseName(piece)}</span>`;
}

export function licenseMeaning(piece: Piece, locale: 'en' | 'bn'): string {
  return LICENSE_INFO[SITE.licenses[piece]].meaning[locale];
}

export function licenseUrl(piece: Piece): string {
  return LICENSE_INFO[SITE.licenses[piece]].url;
}
