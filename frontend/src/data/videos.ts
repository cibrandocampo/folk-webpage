import type { ImageMetadata } from 'astro';
import congostras from '../assets/videos/congostras.jpg';
import esquecidos from '../assets/videos/esquecidos.jpg';
import fiestra from '../assets/videos/fiestra.jpg';
import noite from '../assets/videos/noite.jpg';
import olimia from '../assets/videos/olimia.jpg';
import quintana from '../assets/about/quintana.jpg';

interface Video {
  title: string;
  /** The band only took part in it: the page says so before the title. */
  collaboration?: boolean;
  /** A number on Vimeo, a text on YouTube. */
  id: number | string;
  /** Width / height. */
  ratio: number;
  still: ImageMetadata;
  /** When it was published there, and how long it is: for search engines. */
  uploaded: string;
  seconds: number;
  /** The still has no play button drawn on it: the page adds one. */
  plain?: boolean;
}

export const videos: Video[] = [
  {
    title: 'Xan das Congostras',
    id: 79663652,
    uploaded: '2013-11-18T00:00:00Z',
    seconds: 630,
    ratio: 640 / 350,
    still: congostras,
  },
  {
    title: 'Unha Noite na Eira do Trigo (en Celanova)',
    id: 79175476,
    uploaded: '2013-11-12T00:00:00Z',
    seconds: 267,
    ratio: 640 / 360,
    still: noite,
  },
  {
    title: 'Iermes - Un soño cotián de bolboretas',
    id: 77670038,
    uploaded: '2013-10-24T00:00:00Z',
    seconds: 363,
    ratio: 640 / 360,
    still: quintana,
  },
  {
    title: '"O Limia. El Río del Olvido (2008)"',
    collaboration: true,
    id: 7211118,
    uploaded: '2009-10-22T00:00:00Z',
    seconds: 1099,
    ratio: 640 / 352,
    still: olimia,
    plain: true,
  },
  {
    title: 'Fiestra sobre a cidade',
    id: 'D8SjZtZQjbE',
    uploaded: '2021-05-01T00:00:00Z',
    seconds: 207,
    ratio: 16 / 9,
    still: fiestra,
    plain: true,
  },
  {
    title: '"Esquecidas (2007)"',
    collaboration: true,
    id: 78149298,
    uploaded: '2013-10-30T00:00:00Z',
    seconds: 1272,
    ratio: 640 / 408,
    still: esquecidos,
    plain: true,
  },
];
