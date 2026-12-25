import type { ImageMetadata } from 'astro';
import type { Language } from '../i18n/routes';

type Texts = Record<Language, string>;

/** Captions of the original site, corrected. */
const events = {
  fido: { gl: 'Festival FIDO 2013', es: 'Festival FIDO 2013', en: 'Festival FIDO 2013' },
  limia: { gl: 'Museo da Limia 2013', es: 'Museo da Limia 2013', en: 'Museo da Limia 2013' },
  lorient: { gl: 'Lorient 2012', es: 'Lorient 2012', en: 'Lorient 2012' },
  morocco: { gl: 'Marrocos 2012', es: 'Marruecos 2012', en: 'Morocco 2012' },
  quintana: { gl: 'Quintana 2012', es: 'Quintana 2012', en: 'Quintana 2012' },
  apostle: { gl: 'Apóstolo 2009', es: 'Apóstol 2009', en: 'Festivities of the Apostle 2009' },
  celanova: {
    gl: 'Inauguración do Auditorio de Celanova',
    es: 'Inauguración del Auditorio de Celanova',
    en: 'Opening of the Celanova Auditorium',
  },
} satisfies Record<string, Texts>;

// To improve a photo, replace its file: the page adapts to its size.
const files = import.meta.glob<ImageMetadata>('../assets/gallery/*.jpg', {
  eager: true,
  import: 'default',
});

const photo = (number: string, event: keyof typeof events, gl: string, es: string, en: string) => ({
  image: files[`../assets/gallery/foto${number}.jpg`],
  caption: events[event],
  description: { gl, es, en } satisfies Texts,
});

export const gallery = [
  photo(
    '015',
    'fido',
    'O escenario ao lonxe, baixo o rótulo luminoso do festival',
    'El escenario a lo lejos, bajo el rótulo luminoso del festival',
    'The stage from afar, under the festival’s neon sign',
  ),
  photo(
    '016',
    'fido',
    'O grupo en escena, coa imaxe dun músico proxectada ao fondo',
    'El grupo en escena, con la imagen de un músico proyectada al fondo',
    'The band on stage, with a musician’s image projected behind',
  ),
  photo(
    '017',
    'fido',
    'O grupo tocando, con luces azuis e violetas',
    'El grupo tocando, con luces azules y violetas',
    'The band playing under blue and violet lights',
  ),
  photo(
    '018',
    'fido',
    'O grupo no escenario, co rótulo do festival enriba',
    'El grupo en el escenario, con el rótulo del festival encima',
    'The band on stage, below the festival’s sign',
  ),
  photo(
    '019',
    'fido',
    'Os seis músicos tocando, con luz vermella',
    'Los seis músicos tocando, con luz roja',
    'The six musicians playing under red light',
  ),
  photo(
    '020',
    'limia',
    'Cinco músicos do grupo posan diante dun muro de pedra',
    'Cinco músicos del grupo posan ante un muro de piedra',
    'Five of the musicians pose by a stone wall',
  ),
  photo(
    '021',
    'limia',
    'Un home fala ao micrófono, co grupo sentado detrás, nunha sala de pedra con público',
    'Un hombre habla al micrófono, con el grupo sentado detrás, en una sala de piedra con público',
    'A man speaking at a microphone, the band seated behind him, in a stone hall with an audience',
  ),
  photo(
    '007',
    'lorient',
    'O escenario visto desde detrás do violinista, co público á dereita',
    'El escenario visto desde detrás del violinista, con el público a la derecha',
    'The stage seen from behind the violinist, with the audience on the right',
  ),
  photo(
    '006',
    'lorient',
    'O grupo toca rodeado de público',
    'El grupo toca rodeado de público',
    'The band playing, surrounded by the audience',
  ),
  photo(
    '005',
    'lorient',
    'Violinista e clarinetista tocando xuntos',
    'Violinista y clarinetista tocando juntos',
    'A violinist and a clarinettist playing together',
  ),
  photo(
    '004',
    'lorient',
    'Violín, clarinete e gaita en escena',
    'Violín, clarinete y gaita en escena',
    'Violin, clarinet and bagpipe on stage',
  ),
  photo(
    '012',
    'lorient',
    'Cartel do festival cos horarios dos concertos, co grupo ás 22:00',
    'Cartel del festival con los horarios de los conciertos, con el grupo a las 22:00',
    'The festival’s timetable, with the band at 22:00',
  ),
  photo(
    '013',
    'morocco',
    'Dous músicos diante dunha gran porta con arco, entre palmeiras',
    'Dos músicos ante una gran puerta con arco, entre palmeras',
    'Two musicians before a great arched gate, among palm trees',
  ),
  photo(
    '014',
    'morocco',
    'Seis compañeiros de viaxe nun salón de azulexos',
    'Seis compañeros de viaje en un salón de azulejos',
    'Six travelling companions in a tiled room',
  ),
  photo(
    '010',
    'quintana',
    'Gaita, batería, baixo e guitarra baixo luces azuis',
    'Gaita, batería, bajo y guitarra bajo luces azules',
    'Bagpipe, drums, bass and guitar under blue lights',
  ),
  photo(
    '009',
    'quintana',
    'O grupo tocando no escenario iluminado de azul',
    'El grupo tocando en el escenario iluminado de azul',
    'The band playing on a stage lit in blue',
  ),
  photo(
    '008',
    'quintana',
    'O grupo en escena, con luces de cores',
    'El grupo en escena, con luces de colores',
    'The band on stage under coloured lights',
  ),
  photo(
    '003',
    'apostle',
    'Os músicos aplauden ao remate do concerto',
    'Los músicos aplauden al final del concierto',
    'The musicians applauding at the end of the concert',
  ),
  photo(
    '002',
    'apostle',
    'Clarinete e frauta en primeiro plano, con luz violeta',
    'Clarinete y flauta en primer plano, con luz violeta',
    'Clarinet and flute in the foreground, under violet light',
  ),
  photo(
    '001',
    'apostle',
    'O grupo no escenario, baixo focos vermellos e azuis',
    'El grupo en el escenario, bajo focos rojos y azules',
    'The band on stage under red and blue spotlights',
  ),
  photo(
    '011',
    'celanova',
    'Cinco músicos sentados no escenario, co contrabaixo no chan',
    'Cinco músicos sentados en el escenario, con el contrabajo en el suelo',
    'Five musicians seated on stage, with the double bass on the floor',
  ),
];
