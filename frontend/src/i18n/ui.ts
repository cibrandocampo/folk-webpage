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
  gallery: { previous: string; next: string; close: string };
  discography: {
    onSpotify: string;
    profile: string;
    coverOf: string;
    listen: string;
    label: string;
    guests: string;
    various: string;
    notes: string;
    lyrics: string;
  };
  music: {
    intro: string;
    player: string;
    load: string;
    note: string;
    open: string;
    choose: string;
    best: string;
    all: string;
  };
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
      gallery: 'Fotos dos concertos de Kérkennai en Galicia, Asturias, Lorient e Marrocos.',
      discography: 'Discos de Kérkennai, cos seus temas, notas e letras.',
      music: 'Escoita as cancións de Kérkennai.',
      videos: 'Vídeos de Kérkennai e colaboracións en curtametraxes e documentais.',
      contact: 'Teléfono, correo electrónico e redes sociais de Kérkennai.',
    },
    live: { pastMembersTitle: 'Antigos compoñentes' },
    gallery: { previous: 'Anterior', next: 'Seguinte', close: 'Pechar' },
    discography: {
      onSpotify: 'Toda a discografía está en Spotify.',
      profile: 'Ir ao perfil',
      coverOf: 'Portada de',
      listen: 'Escoitar',
      label: 'Selo',
      guests: 'Colaboran',
      various: 'Varios artistas',
      notes: 'Temas',
      lyrics: 'Letras',
    },
    music: {
      intro: 'Toda a música do grupo está en Spotify. Escóitaa aquí mesmo.',
      player: 'Reprodutor de Spotify',
      load: 'Abrir o reprodutor',
      note: 'O reprodutor é de Spotify: ao abrilo cárganse as súas cookies. Sen iniciar sesión en Spotify soan 30 segundos de cada tema.',
      open: 'Abrir en Spotify',
      choose: 'Escolle que escoitar',
      best: 'Os mellores temas',
      all: 'Ver o perfil completo en Spotify',
    },
    videos: { collaborationIn: 'Colaboración en', play: 'Reproducir', watch: 'Ver en Vimeo' },
    contact: {
      intro: 'Poden poñerse en contacto connosco dalgunha das seguintes formas:',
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
      gallery: 'Fotos de los conciertos de Kérkennai en Galicia, Asturias, Lorient y Marruecos.',
      discography: 'Discos de Kérkennai, con sus temas, notas y letras.',
      music: 'Escucha las canciones de Kérkennai.',
      videos: 'Vídeos de Kérkennai y colaboraciones en cortometrajes y documentales.',
      contact: 'Teléfono, correo electrónico y redes sociales de Kérkennai.',
    },
    live: { pastMembersTitle: 'Antiguos componentes' },
    gallery: { previous: 'Anterior', next: 'Siguiente', close: 'Cerrar' },
    discography: {
      onSpotify: 'Toda la discografía está en Spotify.',
      profile: 'Ir al perfil',
      coverOf: 'Portada de',
      listen: 'Escuchar',
      label: 'Sello',
      guests: 'Colaboran',
      various: 'Varios artistas',
      notes: 'Temas',
      lyrics: 'Letras',
    },
    music: {
      intro: 'Toda la música del grupo está en Spotify. Escúchala aquí mismo.',
      player: 'Reproductor de Spotify',
      load: 'Abrir el reproductor',
      note: 'El reproductor es de Spotify: al abrirlo se cargan sus cookies. Sin iniciar sesión en Spotify suenan 30 segundos de cada tema.',
      open: 'Abrir en Spotify',
      choose: 'Elige qué escuchar',
      best: 'Los mejores temas',
      all: 'Ver el perfil completo en Spotify',
    },
    videos: { collaborationIn: 'Colaboración en', play: 'Reproducir', watch: 'Ver en Vimeo' },
    contact: {
      intro: 'Pueden ponerse en contacto con nosotros de alguna de las siguientes formas:',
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
      about: 'About us',
      live: 'Live',
      gallery: 'Gallery',
      discography: 'Discography',
      music: 'Music',
      videos: 'Videos',
      contact: 'Contact',
    },
    descriptions: {
      home: 'Kérkennai, a folk band formed in 1999 in A Baixa Limia (Ourense, Galicia).',
      about: 'The story of Kérkennai, a folk band from A Baixa Limia, Galicia.',
      live: 'The musicians of Kérkennai and photos of their concerts.',
      gallery: 'Photos of Kérkennai’s concerts in Galicia, Asturias, Lorient and Morocco.',
      discography: 'Kérkennai’s records, with their tracks, notes and lyrics.',
      music: 'Listen to Kérkennai’s songs.',
      videos: 'Videos by Kérkennai and their work for short films and documentaries.',
      contact: 'Kérkennai’s phone, email and social networks.',
    },
    live: { pastMembersTitle: 'Past members' },
    gallery: { previous: 'Previous', next: 'Next', close: 'Close' },
    discography: {
      onSpotify: 'The whole discography is on Spotify.',
      profile: 'Go to the profile',
      coverOf: 'Cover of',
      listen: 'Listen',
      label: 'Label',
      guests: 'Guest musicians',
      various: 'Various artists',
      notes: 'About the tracks',
      lyrics: 'Lyrics',
    },
    music: {
      intro: 'All the band’s music is on Spotify. Listen to it right here.',
      player: 'Spotify player',
      load: 'Open the player',
      note: 'The player belongs to Spotify: opening it loads its cookies. Without a Spotify session, 30 seconds of each track are played.',
      open: 'Open in Spotify',
      choose: 'Choose what to listen to',
      best: 'The best tracks',
      all: 'See the full profile on Spotify',
    },
    videos: { collaborationIn: 'Contribution to', play: 'Play', watch: 'Watch on Vimeo' },
    contact: {
      intro: 'You can contact us in any of these ways:',
      phone: 'By phone:',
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
