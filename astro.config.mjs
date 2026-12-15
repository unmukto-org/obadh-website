// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';
import { existsSync } from 'node:fs';

const site = (process.env.SITE_URL ?? 'https://obadh.unmukto.org').replace(/\/$/, '');

/*
  Whether the Bangla pages are built at all. The sitemap describes what was
  published, so it asks the folder rather than a flag: src/pages/_bn is skipped
  by Astro, and while it is, the sitemap lists English only and pairs nothing.
  See PUBLISHED_LOCALES in src/config.ts for how to switch Bangla back on.
*/
const bangla = existsSync(new URL('./src/pages/bn', import.meta.url));

export default defineConfig({
  site,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { format: 'directory' },

  // The engine playground moved to its own domain; old links keep working.
  redirects: { '/playground/': 'https://obadh.im/' },

  i18n: {
    locales: ['en', 'bn'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },

  integrations: [
    // Review runs on the dev server with hot reload, and Astro's dev image
    // endpoint tells the browser to keep each picture for a year under a URL
    // that does not change when the picture does. Dev only: the built site
    // names every picture by its content hash.
    {
      name: 'dev-images-uncached',
      hooks: {
        'astro:server:setup': ({ server }) => {
          server.middlewares.use((req, res, next) => {
            if (req.url?.startsWith('/_image')) {
              const setHeader = res.setHeader.bind(res);
              res.setHeader = (name, value) =>
                setHeader(name, name.toLowerCase() === 'cache-control' ? 'no-store' : value);
            }
            next();
          });
        },
      },
    },
    // No priority or changefreq: search engines ignore both, and inventing
    // values for fourteen static pages is noise in the file.
    sitemap({
      ...(bangla ? { i18n: { defaultLocale: 'en', locales: { en: 'en', bn: 'bn' } } } : {}),
      /* /thanks/ and /test/ are noindex: /thanks/ means nothing to anyone who
         did not arrive by pressing the download button, and /test/ is for
         people sent the link. A sitemap entry for a page that asks not to be
         indexed is two published statements contradicting each other. */
      filter: (page) =>
        !page.includes('/404') && !page.includes('/thanks') && !page.includes('/test/'),

      // The integration emits en and bn but no x-default, while every page's
      // <head> emits all three. Two published statements of the same fact
      // should not differ, so the English URL is added here as well. The links
      // array is shared between the two URLs of a cluster, hence the guard.
      serialize(item) {
        const links = item.links;
        if (!links) return item;
        const english = links.find((link) => link.lang === 'en');
        if (english && !links.some((link) => link.lang === 'x-default')) {
          links.push({ lang: 'x-default', url: english.url });
        }
        return item;
      },
    }),
  ],

  vite: {
    plugins: [tailwind()],
    build: {
      // The site ships four small islands; one bundle each beats a shared chunk graph.
      assetsInlineLimit: 2048,
    },
  },

  image: {
    // Screenshots come from the app repos and are already the right pixels.
    responsiveStyles: true,
  },
});
