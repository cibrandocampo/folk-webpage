import type { Language } from '../i18n/routes';
import { siteName, ui } from '../i18n/ui';
import { links } from './links';
import { members } from './members';
import { records } from './records';
import { videos } from './videos';

/** What search engines read (JSON-LD, schema.org): it ties the band's name to its domain. */
const bandId = (site: URL) => new URL('/#band', site).href;

export const bandData = (site: URL, logo: string, language: Language) => ({
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  '@id': bandId(site),
  name: siteName,
  description: ui[language].descriptions.home,
  url: site.href,
  logo: new URL(logo, site).href,
  image: new URL('/share.jpg', site).href,
  genre: 'Folk',
  foundingDate: '1999',
  foundingLocation: { '@type': 'Place', name: 'A Baixa Limia, Ourense, Galicia' },
  member: members.map(({ name }) => ({ '@type': 'Person', name })),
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

export const videosData = (site: URL, language: Language) => ({
  '@context': 'https://schema.org',
  '@graph': videos.map(({ title, collaboration, id, still, uploaded, seconds }) => {
    const name = title.replaceAll('"', '');
    return {
      '@type': 'VideoObject',
      name,
      description: `${siteName}: ${collaboration ? `${ui[language].videos.collaborationIn} ` : ''}${name}`,
      thumbnailUrl: new URL(still.src, site).href,
      uploadDate: uploaded,
      duration: `PT${seconds}S`,
      embedUrl:
        typeof id === 'number'
          ? `https://player.vimeo.com/video/${id}`
          : `https://www.youtube.com/embed/${id}`,
      [collaboration ? 'contributor' : 'creator']: {
        '@type': 'MusicGroup',
        '@id': bandId(site),
        name: siteName,
      },
    };
  }),
});
