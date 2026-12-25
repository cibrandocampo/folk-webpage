export const languages = ['gl', 'es', 'en'] as const;
export type Language = (typeof languages)[number];
export const defaultLanguage: Language = 'gl';

/** Slug of every section in every language, in menu order. The only place where paths are written. */
const slugs = {
  home: { gl: '', es: '', en: '' },
  about: { gl: 'presentacion', es: 'presentacion', en: 'about' },
  live: { gl: 'en-directo', es: 'en-directo', en: 'live' },
  gallery: { gl: 'galeria', es: 'galeria', en: 'gallery' },
  discography: { gl: 'discografia', es: 'discografia', en: 'discography' },
  music: { gl: 'musica', es: 'musica', en: 'music' },
  videos: { gl: 'audiovisuais', es: 'audiovisuales', en: 'videos' },
  contact: { gl: 'contacto', es: 'contacto', en: 'contact' },
} satisfies Record<string, Record<Language, string>>;

export type Section = keyof typeof slugs;
export const sections = Object.keys(slugs) as Section[];

/** Path of a section in a language, with leading and trailing slash. */
export function pathOf(section: Section, language: Language): string {
  const parts = [language === defaultLanguage ? '' : language, slugs[section][language]];
  return `/${parts
    .filter(Boolean)
    .map((part) => `${part}/`)
    .join('')}`;
}

/** Every language version of a section, plus `x-default`, for `hreflang` links. */
export function alternatesOf(section: Section): { lang: string; path: string }[] {
  return [
    ...languages.map((lang) => ({ lang, path: pathOf(section, lang) })),
    { lang: 'x-default', path: pathOf(section, defaultLanguage) },
  ];
}

export const pages = sections.flatMap((section) =>
  languages.map((language) => ({ section, language, path: pathOf(section, language) })),
);
