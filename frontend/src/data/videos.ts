import type { ImageMetadata } from 'astro';
import congostras from '../assets/videos/congostras.jpg';
import esquecidos from '../assets/videos/esquecidos.jpg';
import noite from '../assets/videos/noite.jpg';
import olimia from '../assets/videos/olimia.jpg';
import quintana from '../assets/about/quintana.jpg';

interface Video {
  title: string;
  /** The band only took part in it: the page says so before the title. */
  collaboration?: boolean;
  /** Number of the video on Vimeo. */
  id: number;
  /** Width / height. */
  ratio: number;
  still: ImageMetadata;
}

export const videos: Video[] = [
  { title: 'Xan das Congostras', id: 79663652, ratio: 640 / 350, still: congostras },
  {
    title: 'Unha Noite na Eira do Trigo (en Celanova)',
    id: 79175476,
    ratio: 640 / 360,
    still: noite,
  },
  {
    title: 'Iermes - Un soño cotián de bolboretas',
    id: 77670038,
    ratio: 640 / 360,
    still: quintana,
  },
  {
    title: '"O Limia. El Río del Olvido (2008)"',
    collaboration: true,
    id: 7211118,
    ratio: 640 / 352,
    still: olimia,
  },
  {
    title: '"Esquecidas (2007)"',
    collaboration: true,
    id: 78149298,
    ratio: 640 / 408,
    still: esquecidos,
  },
];
