import { records } from './records';
import { links } from './links';
import { siteName } from '../i18n/ui';

/** What search engines read (JSON-LD, schema.org): it ties the band's name to its domain. */
const bandId = (site: URL) => new URL('/#band', site).href;

export const bandData = (site: URL, logo: string) => ({
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  '@id': bandId(site),
  name: siteName,
  url: site.href,
  logo: new URL(logo, site).href,
  image: new URL('/share.jpg', site).href,
  genre: 'Folk',
  foundingDate: '1999',
  foundingLocation: { '@type': 'Place', name: 'A Baixa Limia, Ourense, Galicia' },
  sameAs: [links.instagram, links.spotify, links.wikipedia],
});

export const recordsData = (site: URL) => ({
  '@context': 'https://schema.org',
  '@graph': records.map(({ year, title, various, label, tracks, spotify }) => ({
    '@type': 'MusicAlbum',
    name: title,
    datePublished: `${year}`,
    albumProductionType: `https://schema.org/${various ? 'CompilationAlbum' : 'StudioAlbum'}`,
    recordLabel: { '@type': 'Organization', name: label },
    [various ? 'contributor' : 'byArtist']: {
      '@type': 'MusicGroup',
      '@id': bandId(site),
      name: siteName,
    },
    ...(tracks.length && {
      numTracks: tracks.length,
      track: tracks.map((name) => ({ '@type': 'MusicRecording', name })),
    }),
    ...(spotify && { sameAs: `https://open.spotify.com/album/${spotify}` }),
  })),
});
