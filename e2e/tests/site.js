import { readFileSync } from 'node:fs';

const sitemap = readFileSync('/dist/sitemap-0.xml', 'utf8');
// Only the paths: the sitemap's URLs carry the real domain, which must never be tested from here.
const pathOf = (url) => new URL(url).pathname;

/** The real domain, only to compare addresses written in the pages. */
export const origin = new URL(sitemap.match(/<loc>(.*?)<\/loc>/)[1]).origin;

/** Every page of the build: its path, its language and the path of its version in each language. */
export const pages = [...sitemap.matchAll(/<url>(.*?)<\/url>/gs)].map(([, entry]) => {
  const path = pathOf(entry.match(/<loc>(.*?)<\/loc>/)[1]);
  const versions = Object.fromEntries(
    [...entry.matchAll(/hreflang="(\w\w)" href="([^"]+)"/g)].map(([, language, url]) => [
      language,
      pathOf(url),
    ]),
  );
  const language = Object.keys(versions).find((key) => versions[key] === path);
  return { path, language, versions };
});

export const languageNames = { gl: 'Galego', es: 'Castellano', en: 'English' };
export const menuNames = { gl: 'Menú principal', es: 'Menú principal', en: 'Main menu' };
export const buttonNames = { gl: 'Menú', es: 'Menú', en: 'Menu' };

/** The home pages, one per language. */
export const homes = pages.filter(({ path }) => /^\/(\w\w\/)?$/.test(path));
