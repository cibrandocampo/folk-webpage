import { expect, test } from '@playwright/test';
import { pages } from './site.js';

const videoLinks = [
  'https://www.youtube.com/watch?v=D8SjZtZQjbE',
  'https://vimeo.com/79663652',
  'https://vimeo.com/79175476',
  'https://vimeo.com/77670038',
  'https://vimeo.com/7211118',
  'https://vimeo.com/78149298',
];
const versions = (path) => Object.values(pages.find((page) => page.path === path).versions);
const hrefs = (links) => links.evaluateAll((all) => all.map((link) => link.getAttribute('href')));

/** Answers for Vimeo and YouTube; returns the list of what is asked of them. */
const stubPlayers = async (page) => {
  const asked = [];
  await page.route(/vimeo|youtube/, (route) => {
    asked.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: 'player' });
  });
  return asked;
};

const aboutPages = pages.find((page) => page.path === '/presentacion/').versions;
const videoPages = pages.find((page) => page.path === '/audiovisuais/').versions;
for (const [language, path] of Object.entries(aboutPages)) {
  test(`${path} tells the story with its photos and videos`, async ({ page }) => {
    const asked = await stubPlayers(page);
    await page.goto(path, { waitUntil: 'networkidle' });
    const main = page.getByRole('main');
    await expect(main.getByText('Pepe Quintas')).toBeVisible();
    await expect(main.locator('img')).toHaveCount(5);
    const youtube = 'https://www.youtube.com/watch?v=cmLQCBhyyXc';
    expect(await hrefs(main.locator('a:has(img)'))).toEqual([videoLinks[3], youtube]);
    expect(asked).toEqual([]);

    const players = [
      'https://player.vimeo.com/video/77670038?autoplay=1&dnt=1',
      'https://www.youtube-nocookie.com/embed/cmLQCBhyyXc?autoplay=1',
    ];
    for (const [index, title] of ['Quintana 2012', 'Xan das Congostras'].entries()) {
      await main.getByRole('link', { name: title }).click();
      await expect(main.locator('iframe')).toHaveCount(1);
      await expect(main.locator('iframe')).toHaveAttribute('src', players[index]);
      await expect(main.locator('iframe')).toHaveAttribute('title', title);
      await expect(main.locator('iframe')).toBeFocused();
    }
    await expect(page).toHaveURL(path);
  });

  test(`${path} leads from each short film to its video on this site`, async ({ page }) => {
    for (const [index, id] of ['78149298', '7211118'].entries()) {
      await page.goto(path);
      await page.locator('main a:not(:has(img))').nth(index).click();
      await expect(page).toHaveURL(`${videoPages[language]}#video-${id}`);
      await expect(page.locator(`#video-${id}`)).toBeInViewport();
    }
  });
}

for (const path of versions('/audiovisuais/')) {
  test(`${path} plays the videos in place, one at a time, only when asked`, async ({ page }) => {
    const requests = await stubPlayers(page);
    await page.goto(path, { waitUntil: 'networkidle' });
    const main = page.getByRole('main');
    expect(await hrefs(main.getByRole('link'))).toEqual(videoLinks);
    expect(requests).toEqual([]);
    for (const [index, link] of videoLinks.entries()) {
      await main.locator('article').nth(index).locator('.still').click();
      await expect(main.locator('iframe')).toHaveCount(1);
      const player = main.locator('article').nth(index).locator('iframe');
      await expect(player).toBeFocused();
      const id = link.split(/[/=]/).pop();
      await expect(player).toHaveAttribute(
        'src',
        link.includes('youtube')
          ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
          : `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`,
      );
    }
    await expect(main.locator('.still')).toHaveCount(5);
    // The last one, 640×408, has the shape of its film: no black bars.
    const { width, height } = await main.locator('iframe').boundingBox();
    expect(width / height).toBeCloseTo(640 / 408, 1);
  });
}

for (const path of versions('/contacto/')) {
  test(`${path} gives the phone, the email and the social links`, async ({ page }) => {
    await page.goto(path);
    expect(await hrefs(page.getByRole('main').getByRole('link'))).toEqual([
      'tel:+34654877003',
      'mailto:sindobande@gmail.com',
      expect.stringContaining('open.spotify.com/artist/'),
      expect.stringContaining('instagram.com/'),
      expect.stringContaining('facebook.com/'),
      expect.stringContaining('wikipedia.org/'),
    ]);
    // The networks are icons alone: each one needs its name.
    for (const name of ['Spotify', 'Instagram', 'Facebook', 'Wikipedia']) {
      const network = page.getByRole('link', { name, exact: true });
      await expect(network).toHaveAttribute('title', name);
      await expect(network.locator('svg')).toBeVisible();
    }
  });
}

test('no page loads anything from other sites', async ({ page }) => {
  const outside = [];
  page.on('request', (request) => {
    if (!request.url().startsWith('http://localhost:4321/')) outside.push(request.url());
  });
  for (const { path } of pages) await page.goto(path, { waitUntil: 'networkidle' });
  expect(outside).toEqual([]);
});

test('ctrl-click opens the video on Vimeo, in another tab', async ({ page, context }) => {
  await context.route('https://vimeo.com/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: 'Vimeo' }),
  );
  await page.goto('/audiovisuais/');
  const opened = context.waitForEvent('page');
  await page
    .locator('.still')
    .last()
    .click({ modifiers: ['ControlOrMeta'] });
  await expect(await opened).toHaveURL(videoLinks.at(-1));
  await expect(page.locator('iframe')).toHaveCount(0);
});

const lineUp = {
  '/en-directo/': {
    members: [
      ['Juan Seara', 'Frauta', 'Whistles', 'Gaita', 'Acordeón', 'Voz'],
      ['Sindo Otero', 'Guitarra', 'Voz'],
      ['David Cid', 'Baixo'],
      ['Adrián Rodríguez', 'Batería', 'Percusión'],
      ['José M. López', 'Clarinete', 'Saxo'],
      ['Pablo Camarero', 'Violín'],
    ],
    title: 'Antigos compoñentes',
    past: [
      'Pepe Quintas: baixo eléctrico, voz',
      'Pepa Rodríguez: clarinete, percusión, voz',
      'Lucía Rodríguez: frauta, voz',
      'Carlos Campos: violín',
      'Felipe Rodicio: violín',
    ],
  },
  '/es/en-directo/': {
    members: [
      ['Juan Seara', 'Flauta travesera', 'Whistles', 'Gaita', 'Acordeón', 'Voz'],
      ['Sindo Otero', 'Guitarra', 'Voz'],
      ['David Cid', 'Bajo'],
      ['Adrián Rodríguez', 'Batería', 'Percusión'],
      ['José M. López', 'Clarinete', 'Saxofón'],
      ['Pablo Camarero', 'Violín'],
    ],
    title: 'Antiguos componentes',
    past: [
      'Pepe Quintas: bajo eléctrico, voz',
      'Pepa Rodríguez: clarinete, percusión, voz',
      'Lucía Rodríguez: flauta travesera, voz',
      'Carlos Campos: violín',
      'Felipe Rodicio: violín',
    ],
  },
  '/en/live/': {
    members: [
      ['Juan Seara', 'Flute', 'Whistles', 'Galician bagpipe', 'Accordion', 'Vocals'],
      ['Sindo Otero', 'Guitar', 'Vocals'],
      ['David Cid', 'Bass'],
      ['Adrián Rodríguez', 'Drums', 'Percussion'],
      ['José M. López', 'Clarinet', 'Saxophone'],
      ['Pablo Camarero', 'Violin'],
    ],
    title: 'Past members',
    past: [
      'Pepe Quintas: electric bass, vocals',
      'Pepa Rodríguez: clarinet, percussion, vocals',
      'Lucía Rodríguez: flute, vocals',
      'Carlos Campos: violin',
      'Felipe Rodicio: violin',
    ],
  },
};
for (const [path, { members, title, past }] of Object.entries(lineUp)) {
  test(`${path} names the musicians and their instruments in its language`, async ({ page }) => {
    await page.goto(path);
    const shown = await page
      .locator('.members > li')
      .evaluateAll((all) =>
        all.map((member) => [...member.querySelectorAll('h2, li')].map((item) => item.innerText)),
      );
    expect(shown).toEqual(members);
    await expect(page.locator('.past-title')).toHaveText(title);
    await expect(page.locator('.past li')).toHaveText(past);
  });
}

for (const path of versions('/en-directo/')) {
  test(`${path} shows the musicians, the live photos and the past members`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('.members > li')).toHaveCount(6);
    await expect(page.locator('.members h2').first()).toHaveText('Juan Seara');
    await expect(page.locator('.members > li').first().locator('li')).toHaveCount(5);
    await expect(page.locator('.photos figure')).toHaveCount(6);
    await expect(page.locator('.past li')).toHaveCount(5);
    const images = page.getByRole('main').locator('img');
    await expect(images).toHaveCount(12);
    for (const image of await images.all()) {
      await expect(image).toHaveAttribute('alt', /^\S.+: \S/);
      expect((await image.boundingBox()).width).toBeLessThanOrEqual(150);
    }
  });
}

const tracks = [
  ['Fiestra', 'Fiestra sobre a cidade', 9],
  [undefined, undefined, 0],
  ['No Río do Esquecemento', 'Volta da Feira', 10],
  ['No Ar', 'Limialba', 11],
];
const discography = {
  '/discografia/': {
    music: '/musica/',
    listen: 'Escoitar',
    folded: ['Temas', 'Letras', 'Letras', 'Letras'],
    words: [
      ['Selo: Phonos', 'Colaboran: Uxía', 'Din que se unha'],
      ['Varios artistas', 'Selo: Keltia Musique'],
      ['Selo: Zouma Records', 'Mirar ó pasado'],
      ['Colaboran: Sabela Dacal', 'No Val do Limia'],
    ],
    credit: 'Letra e música: Sindo Otero',
  },
  '/es/discografia/': {
    music: '/es/musica/',
    listen: 'Escuchar',
    folded: ['Temas', 'Letras', 'Letras', 'Letras'],
    words: [
      ['Sello: Phonos', 'Colaboran: Uxía', 'Dicen que si una'],
      ['Varios artistas', 'Sello: Keltia Musique'],
      ['Sello: Zouma Records', 'Mirar al pasado'],
      ['Colaboran: Sabela Dacal', 'En el valle del río'],
    ],
    credit: 'Letra y música: Sindo Otero',
  },
  '/en/discography/': {
    music: '/en/music/',
    listen: 'Listen',
    folded: ['About the tracks', 'Lyrics', 'Lyrics', 'Lyrics'],
    words: [
      ['Label: Phonos', 'Guest musicians: Uxía', 'They say that if'],
      ['Various artists', 'Label: Keltia Musique'],
      ['Label: Zouma Records', 'To look at the past'],
      ['Guest musicians: Sabela Dacal', 'In the valley of the Limia'],
    ],
    credit: 'Lyrics and music: Sindo Otero',
  },
};
for (const [path, { music, listen, folded, words, credit }] of Object.entries(discography)) {
  test(`${path} holds the records, in its language, and leads to the music page`, async ({
    page,
  }) => {
    await page.goto(path);
    const records = page.locator('article');
    const index = page.locator('.index a');
    expect(await hrefs(index)).toEqual(['#2013', '#2012', '#2007', '#2003']);
    await index.last().click();
    await expect(records.last()).toBeInViewport();
    // Everything stays on this site: no link leads out of it.
    await expect(page.locator('main a[href^="http"]')).toHaveCount(0);
    await expect(records).toHaveCount(4);
    for (const [index, [first, last, count]] of tracks.entries()) {
      const shown = records.nth(index).locator(':scope > ol > li');
      await expect(shown).toHaveCount(count);
      if (count) await expect(shown.first()).toHaveText(first);
      if (count) await expect(shown.last()).toHaveText(last);
      for (const word of words[index]) await expect(records.nth(index)).toContainText(word);
    }
    await expect(page.locator('.listen')).toHaveText([listen, listen, listen]);
    await expect(page.locator('summary')).toHaveText(folded);
    await expect(page.locator('.notes strong').nth(1)).toHaveText(`Bande (${credit})`);
    expect(await hrefs(page.locator('.listen'))).toEqual(
      ['2013', '2007', '2003'].map((year) => `${music}#${year}`),
    );
    await expect(page.locator('audio, iframe')).toHaveCount(0);
  });

  test(`${path}: notes and lyrics open when asked, and are marked as Galician`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(page.locator('details')).toHaveCount(4);
    const verse = page.getByText('Vexo Bande, vexo Bande').last();
    await expect(verse).toBeHidden();
    for (const summary of await page.locator('summary').all()) await summary.click();
    await expect(verse).toBeVisible();
    await expect(page.locator('details section')).toHaveCount(5);
    await expect(page.locator('.notes li')).toHaveCount(9);
    // Every verse on its own line.
    const verses = await page
      .locator('details section em')
      .evaluateAll((all) => all.map((lyric) => lyric.innerText.split('\n').filter(Boolean).length));
    expect(verses).toEqual([11, 32, 23, 40, 10]);
    expect(await verse.evaluate((element) => element.closest('[lang]').lang)).toBe('gl');
  });
}

test('the covers are never larger than their files', async ({ page }) => {
  for (const width of [360, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/discografia/');
    const widths = await page
      .locator('.cover img')
      .evaluateAll((all) => all.map((image) => image.getBoundingClientRect().width));
    expect(Math.max(...widths)).toBeLessThanOrEqual(200);
  }
});
