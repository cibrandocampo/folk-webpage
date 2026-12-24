import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { alternatesOf, defaultLanguage, languages, pages, pathOf } from './src/i18n/routes.ts';

const site = 'https://kerkennai.com';

/** Stops the build when a page is missing from the route map: it would have no language links. */
const checkRoutes = {
  name: 'check-routes',
  hooks: {
    'astro:build:done': ({ pages: built }) => {
      const known = new Set([...pages.map(({ path }) => path), '/404/']);
      const unknown = built
        .map(({ pathname }) => `/${pathname}`)
        .filter((path) => !known.has(path));
      if (unknown.length)
        throw new Error(`Pages missing from the route map: ${unknown.join(', ')}`);
    },
  },
};

export default defineConfig({
  site,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: defaultLanguage,
    locales: [...languages],
    routing: { prefixDefaultLocale: false },
  },
  // The old site served English at /uk/. A static build turns this into an HTML redirect page.
  redirects: { '/uk/': pathOf('home', 'en') },
  integrations: [
    checkRoutes,
    sitemap({
      // The integration's own `i18n` option pairs pages by identical path, and our slugs are translated.
      serialize(item) {
        const page = pages.find(({ path }) => path === new URL(item.url).pathname);
        if (!page) return undefined; // checkRoutes reports it: errors thrown here are only logged.
        const links = alternatesOf(page.section).map(({ lang, path }) => ({
          lang,
          url: new URL(path, site).href,
        }));
        return { ...item, links };
      },
    }),
  ],
});
