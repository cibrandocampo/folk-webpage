import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kerkennai.com',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'gl',
    locales: ['gl', 'es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // The old site served English at /uk/. A static build turns this into an HTML redirect page.
  redirects: { '/uk/': '/en/' },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'gl', locales: { gl: 'gl', es: 'es', en: 'en' } } }),
  ],
});
