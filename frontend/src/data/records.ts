import type { ImageMetadata } from 'astro';
import cover2003 from '../assets/covers/2003.jpg';
import cover2007 from '../assets/covers/2007.jpg';
import cover2012 from '../assets/covers/2012.jpg';
import cover2013 from '../assets/covers/2013.jpg';

export interface Record {
  year: number;
  title: string;
  /** A compilation with other artists. */
  various?: { note: string };
  label: string;
  cover: ImageMetadata;
  tracks: string[];
  guests: string[];
  /** Album on Spotify: https://open.spotify.com/album/<id>. */
  spotify?: string;
}

/** The band's best tracks, chosen on Spotify: https://open.spotify.com/playlist/<id>. */
export const playlist = '3dpqAueMAV6EOjHWRlagFe';

/** Newest first. The year identifies the record in the address (`#2013`) and on the music page. */
export const records: Record[] = [
  {
    year: 2013,
    title: 'Un soño cotián de bolboretas',
    label: 'Phonos',
    cover: cover2013,
    tracks: [
      'Fiestra',
      'Bande (con Uxía)',
      'Antípodas',
      '11 Pasos',
      'Valse da Roseira (con Pablo Díaz)',
      'Iermes',
      'Camiño de Calvos de Randín',
      'Xan das Congostras - O Xan de Anamán',
      'Fiestra sobre a cidade',
    ],
    guests: ['Uxía', 'Pablo Díaz', 'Pedro Pascual', 'Pablo Condo', 'Ariel Ninas', 'María Moruja'],
    spotify: '2OUY6GiscuWRKjP39CsBMI',
  },
  {
    year: 2012,
    title: '42ème Festival Interceltique de Lorient',
    various: { note: '(Année de L’Acadie - Celtic Music - Keltia Musique)' },
    label: 'Keltia Musique',
    cover: cover2012,
    tracks: [],
    guests: [],
  },
  {
    year: 2007,
    title: 'Nas Beiras de Lethes',
    label: 'Zouma Records',
    cover: cover2007,
    tracks: [
      'No Río do Esquecemento',
      'Unha d’Herbas',
      'Vía Nova',
      'Deiquí a Alá',
      'A Través do Tempo',
      'Soños en Quercus',
      'Na Telleira',
      'Giga-lo',
      'Rock & Folk',
      'Volta da Feira',
    ],
    guests: ['David Gonzáles Outumuro', 'Sabela Dacal'],
    spotify: '4vcWQCjNBRc4Ef2nU29KC4',
  },
  {
    year: 2003,
    title: 'Vía Nova',
    label: 'Zouma Records',
    cover: cover2003,
    tracks: [
      'No Ar',
      'Andaina',
      'Alalá de Lobeira',
      'Titiritaina',
      'Xabadella',
      'A Carreira do Avelino',
      'Nas Sendas da Lúa',
      'Xativaite',
      'Marcha Fugaz',
      'Repicón',
      'Limialba',
    ],
    guests: ['Sabela Dacal', 'Pablo Dalama', 'Fernando Risco', 'Ivan Salgado'],
    spotify: '4al2vADEN7ZBBW6fFZP8tY',
  },
];
