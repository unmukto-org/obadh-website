#!/usr/bin/env node
/**
 * Checks what a crawler, a chat window and an assistant actually receive.
 *
 *   npm run build && node scripts/verify-seo.mjs
 *
 * Read against the built HTML rather than the source, because every one of
 * these is a claim made to somebody else's machine: a canonical that points at
 * the wrong URL, a card that names an image that was never generated, or a
 * page in the sitemap that asks not to be indexed are all invisible locally
 * and wrong in public.
 */
import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkPlaygroundRedirect, playgroundRoute } from './playground-redirect.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE = 'https://obadh.unmukto.org';

if (!existsSync(DIST)) {
  console.error('No dist/. Run: npm run build');
  process.exit(2);
}

let failed = 0;
const fail = (where, message) => {
  failed += 1;
  console.error(`  ✗ ${where}: ${message}`);
};

/**
 * Every built page, including the ones that are not an index.html. The 404 is
 * a page too, and it is where four links into an unbuilt /bn/ hid while this
 * walked index files only.
 */
async function pages(dir = DIST, found = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await pages(full, found);
    else if (entry.name.endsWith('.html')) found.push(full);
  }
  return found;
}

const files = (await pages()).sort();

/*
  Which languages were actually built. Bangla can be switched off as a whole
  (PUBLISHED_LOCALES in src/config.ts, with src/pages/bn renamed to _bn), and
  the two halves of that switch live in different places. Rather than trust
  either, read what came out: if /bn/ was built, every page must name it as an
  alternate; if it was not, no page may point into it. A switch done halfway
  fails here in whichever direction it was left.
*/
const banglaBuilt = existsSync(join(DIST, 'bn', 'index.html'));
console.log(`languages built: ${banglaBuilt ? 'English and Bangla' : 'English only'}\n`);
const attr = (html, re) => html.match(re)?.[1];

// --- per page -------------------------------------------------------------
console.log('open graph and canonical');
if (!existsSync(join(DIST, playgroundRoute, 'index.html'))) fail(playgroundRoute, 'redirect is missing');

const cards = new Set();
let checked = 0;

for (const file of files) {
  const route = '/' + relative(DIST, file).replace(/index\.html$/, '');
  const html = await readFile(file, 'utf8');
  if (route === playgroundRoute) {
    checkPlaygroundRedirect(html, fail);
    continue;
  }
  const noindex = /name="robots" content="[^"]*noindex/.test(html);

  const get = (property) =>
    attr(html, new RegExp(`<meta property="${property}" content="([^"]*)"`)) ??
    attr(html, new RegExp(`<meta name="${property}" content="([^"]*)"`));

  const title = attr(html, /<title>([^<]*)<\/title>/);
  const description = get('description');

  // Titles and descriptions are what a result listing shows, and both get cut.
  if (!title) fail(route, 'no <title>');
  else if (title.length > 65) fail(route, `title is ${title.length} chars`);
  /* The ceiling matches scripts/audit.mjs. Two checks disagreeing about the
     same number is how a page ends up passing one and failing the other. */
  if (!description) fail(route, 'no description');
  else if (description.length < 70 || description.length > 165) {
    fail(route, `description is ${description.length} chars`);
  }

  // The card. Every field, because a missing width makes some clients refetch
  // and a missing alt is a blank line to anyone using a screen reader.
  for (const property of [
    'og:type',
    'og:site_name',
    'og:locale',
    'og:title',
    'og:description',
    'og:image',
    'og:image:type',
    'og:image:width',
    'og:image:height',
    'og:image:alt',
    'twitter:card',
    'twitter:title',
    'twitter:image',
    'twitter:image:alt',
  ]) {
    if (!get(property)) fail(route, `missing ${property}`);
  }

  const image = get('og:image');
  if (image) {
    if (!image.startsWith('https://')) fail(route, `og:image is not absolute: ${image}`);
    const local = join(DIST, image.replace(SITE, ''));
    if (!existsSync(local)) fail(route, `og:image is missing from the build: ${image}`);
    else {
      cards.add(image);
      const { size } = await stat(local);
      // Some clients drop a card over 5 MB and most warn well before that.
      if (size > 5_000_000) fail(route, `og:image is ${(size / 1e6).toFixed(1)} MB`);
    }
  }
  if (get('twitter:image') !== image) fail(route, 'twitter:image differs from og:image');

  // A card in the wrong language is worse than no card.
  const bangla = route.startsWith('/bn/');
  if (get('og:locale') !== (bangla ? 'bn_BD' : 'en_US')) {
    fail(route, `og:locale is ${get('og:locale')}`);
  }
  if (image && bangla !== image.includes('-bn.png')) {
    fail(route, `${bangla ? 'Bangla page has an English card' : 'English page has a Bangla card'}`);
  }

  // Canonical, and the pair of hreflang links that make the two languages one
  // cluster rather than duplicates of each other.
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  if (noindex) {
    if (canonical) fail(route, 'noindex page still declares a canonical');
  } else {
    if (!canonical) fail(route, 'no canonical');
    else if (canonical !== `${SITE}${route}`) fail(route, `canonical is ${canonical}`);
    if (banglaBuilt) {
      for (const lang of ['en', 'bn', 'x-default']) {
        if (!html.includes(`hreflang="${lang}"`)) fail(route, `no hreflang=${lang}`);
      }
    } else if (html.includes('hreflang=')) {
      // One language, so no cluster: an alternate here names a page that
      // either does not exist or is this page again.
      fail(route, 'declares hreflang alternates, but only one language is built');
    }
  }

  // Structured data has to parse. A broken block is silently ignored by every
  // consumer, which is the same as not having written it.
  for (const [, json] of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  )) {
    try {
      JSON.parse(json);
    } catch (error) {
      fail(route, `JSON-LD does not parse: ${error.message}`);
    }
  }
  if (!noindex && !html.includes('application/ld+json')) fail(route, 'no structured data');

  // A released product must never send visitors or crawlers to a placeholder.
  if (/apps\.apple\.com[^"\s<]*id0{5,}/.test(html)) fail(route, 'placeholder App Store URL');
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let graph;
    try { graph = JSON.parse(json)['@graph'] ?? []; } catch { continue; }
    for (const app of graph.filter((node) => node['@type'] === 'SoftwareApplication')) {
      if (!app.softwareVersion || !app.downloadUrl?.startsWith('https://')) {
        fail(route, 'released app is missing a version or real download URL');
      }
      if (app.url?.startsWith(SITE)) {
        const page = join(DIST, app.url.slice(SITE.length), 'index.html');
        if (!existsSync(page)) fail(route, `app page missing: ${app.url}`);
      }
    }
  }


  // Nothing may point into a language that was not built.
  if (!banglaBuilt) {
    const into = html.match(/href="\/bn\/[^"]*"/g) ?? [];
    if (into.length) fail(route, `links into /bn/, which is not built: ${into[0]}`);
    if (get('og:locale:alternate')) fail(route, 'names an og:locale:alternate that is not built');
  }

  checked += 1;
}

console.log(`  ${checked} pages, ${cards.size} distinct cards`);

// --- sitemap and robots ---------------------------------------------------
console.log('\nsitemap and robots');

const sitemap = await readFile(join(DIST, 'sitemap-0.xml'), 'utf8');
const listed = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);

for (const file of files) {
  const route = '/' + relative(DIST, file).replace(/index\.html$/, '');
  const html = await readFile(file, 'utf8');
  const noindex = /name="robots" content="[^"]*noindex/.test(html);
  const inSitemap = listed.includes(`${SITE}${route}`);
  if (noindex && inSitemap) fail(route, 'noindex, yet listed in the sitemap');
  if (!noindex && !inSitemap && !route.includes('404')) fail(route, 'indexable, yet not in the sitemap');
}
if (!banglaBuilt) {
  const stray = listed.filter((url) => url.startsWith(`${SITE}/bn/`));
  if (stray.length) fail('sitemap', `lists ${stray.length} /bn/ URLs, which are not built`);
  if (sitemap.includes('hreflang="bn"')) fail('sitemap', 'pairs pages with a Bangla alternate that is not built');
}
console.log(`  ${listed.length} URLs listed`);

const robots = await readFile(join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`)) fail('robots.txt', 'no sitemap line');
for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended']) {
  if (!robots.includes(bot)) fail('robots.txt', `${bot} is not named`);
}
if (!existsSync(join(DIST, 'llms.txt'))) fail('llms.txt', 'not in the build');
console.log('  robots.txt and llms.txt present');

console.log(failed ? `\n${failed} problems` : '\nall good');
process.exit(failed ? 1 : 0);
