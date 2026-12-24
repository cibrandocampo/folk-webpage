import type { Language, Section } from './routes';

export const siteName = 'Kérkennai';

/** Each language's own name, as shown in the language switch. */
export const languageNames: Record<Language, string> = {
  gl: 'Galego',
  es: 'Castellano',
  en: 'English',
};

export const openGraphLocales: Record<Language, string> = {
  gl: 'gl_ES',
  es: 'es_ES',
  en: 'en_GB',
};

interface Labels {
  skipToContent: string;
  menuButton: string;
  mainMenu: string;
  languageMenu: string;
  /** Name of each section, in the menu and as the page's `h1`. */
  sections: Record<Section, string>;
  descriptions: Record<Section, string>;
  live: { pastMembersTitle: string };
  videos: { collaborationIn: string; play: string; watch: string };
  contact: { intro: string; phone: string; email: string; elsewhere: string };
  notFound: { title: string; message: string; home: string };
}

export const ui: Record<Language, Labels> = {
  gl: {
    skipToContent: 'Ir ao contido',
    menuButton: 'Menú',
    mainMenu: 'Menú principal',
    languageMenu: 'Idioma',
    sections: {
      home: 'Inicio',
      about: 'Presentación',
      live: 'En directo',
      gallery: 'Galería',
      discography: 'Discografía',
      music: 'Música',
      videos: 'Audiovisuais',
      contact: 'Contacto',
    },
    descriptions: {
      home: 'Kérkennai, grupo de música folk nado en 1999 na Baixa Limia (Ourense).',
      about: 'Historia de Kérkennai, grupo de música folk da Baixa Limia.',
      live: 'Os músicos de Kérkennai e fotos dos seus concertos.',
      gallery: 'Fotos dos concertos de Kérkennai en Galicia, Lorient e Marrocos.',
      discography: 'Discos de Kérkennai, cos seus temas, notas e letras.',
      music: 'Escoita as cancións de Kérkennai.',
      videos: 'Vídeos de Kérkennai e colaboracións en curtametraxes e documentais.',
      contact: 'Teléfono, correo electrónico e redes sociais de Kérkennai.',
    },
    live: { pastMembersTitle: 'Antigos compoñentes' },
    videos: { collaborationIn: 'Colaboración en', play: 'Reproducir', watch: 'Ver en Vimeo' },
    contact: {
      intro: 'Poden porse en contacto connosco, dalgunha das seguintes formas:',
      phone: 'Por teléfono:',
      email: 'Por email:',
      elsewhere: 'Noutros sitios',
    },
    notFound: {
      title: 'Páxina non atopada',
      message: 'Esta páxina non existe ou cambiou de enderezo.',
      home: 'Ir ao inicio',
    },
  },
  es: {
    skipToContent: 'Ir al contenido',
    menuButton: 'Menú',
    mainMenu: 'Menú principal',
    languageMenu: 'Idioma',
    sections: {
      home: 'Inicio',
      about: 'Presentación',
      live: 'En directo',
      gallery: 'Galería',
      discography: 'Discografía',
      music: 'Música',
      videos: 'Audiovisuales',
      contact: 'Contacto',
    },
    descriptions: {
      home: 'Kérkennai, grupo de música folk nacido en 1999 en A Baixa Limia (Ourense).',
      about: 'Historia de Kérkennai, grupo de música folk de A Baixa Limia.',
      live: 'Los músicos de Kérkennai y fotos de sus conciertos.',
      gallery: 'Fotos de los conciertos de Kérkennai en Galicia, Lorient y Marruecos.',
      discography: 'Discos de Kérkennai, con sus temas, notas y letras.',
      music: 'Escucha las canciones de Kérkennai.',
      videos: 'Vídeos de Kérkennai y colaboraciones en cortometrajes y documentales.',
      contact: 'Teléfono, correo electrónico y redes sociales de Kérkennai.',
    },
    live: { pastMembersTitle: 'Antiguos componentes' },
    videos: { collaborationIn: 'Colaboración en', play: 'Reproducir', watch: 'Ver en Vimeo' },
    contact: {
      intro: 'Pueden ponerse en contacto con nosotros, de alguna de las siguientes formas:',
      phone: 'Por teléfono:',
      email: 'Por email:',
      elsewhere: 'En otros sitios',
    },
    notFound: {
      title: 'Página no encontrada',
      message: 'Esta página no existe o ha cambiado de dirección.',
      home: 'Ir al inicio',
    },
  },
  en: {
    skipToContent: 'Skip to content',
    menuButton: 'Menu',
    mainMenu: 'Main menu',
    languageMenu: 'Language',
    sections: {
      home: 'Home',
      about: 'Presentation',
      live: 'On the Stage',
      gallery: 'Gallery',
      discography: 'Discography',
      music: 'Music',
      videos: 'Audiovisual',
      contact: 'Contact',
    },
    descriptions: {
      home: 'Kérkennai, a folk band formed in 1999 in A Baixa Limia (Ourense, Galicia).',
      about: 'The story of Kérkennai, a folk band from A Baixa Limia, Galicia.',
      live: 'The musicians of Kérkennai and photos of their concerts.',
      gallery: 'Photos of Kérkennai’s concerts in Galicia, Lorient and Morocco.',
      discography: 'Kérkennai’s records, with their tracks, notes and lyrics.',
      music: 'Listen to Kérkennai’s songs.',
      videos: 'Videos by Kérkennai and their work for short films and documentaries.',
      contact: 'Kérkennai’s phone, email and social networks.',
    },
    live: { pastMembersTitle: 'Past members' },
    videos: { collaborationIn: 'Collaboration in', play: 'Play', watch: 'Watch on Vimeo' },
    contact: {
      intro: 'You can contact us in any of these ways:',
      phone: 'By telephone:',
      email: 'By email:',
      elsewhere: 'Elsewhere',
    },
    notFound: {
      title: 'Page not found',
      message: 'This page does not exist or has moved.',
      home: 'Go to the home page',
    },
  },
};
