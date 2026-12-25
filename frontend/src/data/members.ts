import type { ImageMetadata } from 'astro';
import type { Language } from '../i18n/routes';

/** Names of the instruments, as the band wrote them in each language. */
export const instruments = {
  flute: { gl: 'Frauta', es: 'Flauta travesera', en: 'Flute' },
  whistles: { gl: 'Whistles', es: 'Whistles', en: 'Whistles' },
  bagpipe: { gl: 'Gaita', es: 'Gaita', en: 'Galician bagpipe' },
  accordion: { gl: 'Acordeón', es: 'Acordeón', en: 'Accordion' },
  voice: { gl: 'Voz', es: 'Voz', en: 'Vocals' },
  guitar: { gl: 'Guitarra', es: 'Guitarra', en: 'Guitar' },
  bass: { gl: 'Baixo', es: 'Bajo', en: 'Bass' },
  electricBass: { gl: 'Baixo eléctrico', es: 'Bajo eléctrico', en: 'Electric bass' },
  drums: { gl: 'Batería', es: 'Batería', en: 'Drums' },
  percussion: { gl: 'Percusión', es: 'Percusión', en: 'Percussion' },
  clarinet: { gl: 'Clarinete', es: 'Clarinete', en: 'Clarinet' },
  saxophone: { gl: 'Saxo', es: 'Saxofón', en: 'Saxophone' },
  violin: { gl: 'Violín', es: 'Violín', en: 'Violin' },
} satisfies Record<string, Record<Language, string>>;

export type Instrument = keyof typeof instruments;

const photos = import.meta.glob<ImageMetadata>('../assets/live/*.jpg', {
  eager: true,
  import: 'default',
});
const photo = (number: number) => photos[`../assets/live/comp${number}.jpg`];

interface Picture {
  name: string | Record<Language, string>;
  photo: ImageMetadata;
  /** What is played in the picture, for its description. */
  playing: Instrument[];
}

export const members: (Picture & { name: string; plays: Instrument[] })[] = [
  {
    name: 'Juan Seara',
    photo: photo(1),
    playing: ['flute'],
    plays: ['flute', 'whistles', 'bagpipe', 'accordion', 'voice'],
  },
  { name: 'Sindo Otero', photo: photo(2), playing: ['guitar'], plays: ['guitar', 'voice'] },
  { name: 'David Cid', photo: photo(3), playing: ['bass'], plays: ['bass'] },
  { name: 'Adrián Rodríguez', photo: photo(4), playing: ['drums'], plays: ['drums', 'percussion'] },
  {
    name: 'José M. López',
    photo: photo(5),
    playing: ['saxophone'],
    plays: ['clarinet', 'saxophone'],
  },
  { name: 'Pablo Camarero', photo: photo(6), playing: ['violin'], plays: ['violin'] },
];

export const livePhotos: Picture[] = [
  { name: 'Juan Seara', photo: photo(7), playing: ['accordion'] },
  { name: 'Juan Seara', photo: photo(8), playing: ['flute'] },
  { name: 'Sindo Otero', photo: photo(9), playing: ['guitar'] },
  {
    name: { gl: 'Pablo e Josele', es: 'Pablo y Josele', en: 'Pablo and Josele' },
    photo: photo(10),
    playing: ['violin', 'clarinet'],
  },
  { name: 'David Cid', photo: photo(11), playing: ['bass'] },
  { name: 'Adrián Rodríguez', photo: photo(12), playing: ['drums'] },
];

export const pastMembers: { name: string; plays: Instrument[] }[] = [
  { name: 'Pepe Quintas', plays: ['electricBass', 'voice'] },
  { name: 'Pepa Rodríguez', plays: ['clarinet', 'percussion', 'voice'] },
  { name: 'Lucía Rodríguez', plays: ['flute', 'voice'] },
  { name: 'Carlos Campos', plays: ['violin'] },
  { name: 'Felipe Rodicio', plays: ['violin'] },
];
