import { expect, test } from '@playwright/test';
import { homes, origin as site, pages } from './site.js';

const dataOf = async (page) =>
  JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());

test('titles and descriptions are never repeated in a language', async ({ page }) => {
  const seen = { gl: [], es: [], en: [] };
  for (const { path, language } of pages) {
    await page.goto(path);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    seen[language].push(await page.title(), description);
  }
  for (const texts of Object.values(seen)) {
    expect(texts).toHaveLength(16);
    expect(new Set(texts).size).toBe(16);
  }
});

for (const { path } of pages) {
  test(`${path} is shared with a picture that exists`, async ({ page, request }) => {
    await page.goto(path);
    const meta = (name) => page.locator(`meta[property="${name}"]`).getAttribute('content');
    expect(await meta('og:url')).toBe(site + path);
    const image = await meta('og:image');
    expect(image.startsWith(`${site}/`)).toBe(true);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    );
    const response = await request.get(new URL(image).pathname);
    expect(response.headers()['content-type']).toBe('image/jpeg');
  });
}

for (const { path } of homes) {
  test(`${path} ties the band to its domain and profiles`, async ({ page, request }) => {
    await page.goto(path);
    const band = await dataOf(page);
    expect(band).toMatchObject({
      '@type': 'MusicGroup',
      name: (await page.title()).split(' | ')[0],
      description: await page.locator('meta[name="description"]').getAttribute('content'),
      url: `${site}/`,
      foundingDate: '1999',
      genre: 'Folk',
    });
    expect(band.foundingLocation.name).toContain('Baixa Limia');
    expect(band.member).toHaveLength(6);
    expect(band.sameAs.map((url) => new URL(url).host)).toEqual([
      'www.instagram.com',
      'open.spotify.com',
      'gl.wikipedia.org',
    ]);
    expect((await request.get(new URL(band.logo).pathname)).status()).toBe(200);
  });
}

test('the discography describes its four records', async ({ page }) => {
  for (const path of ['/discografia/', '/es/discografia/', '/en/discography/']) {
    await page.goto(path);
    const { '@graph': albums } = await dataOf(page);
    const shown = albums.map((album) => [album.name, album.datePublished, album.numTracks]);
    expect(shown).toEqual([
      ['Un soño cotián de bolboretas', '2013', 9],
      ['42ème Festival Interceltique de Lorient', '2012', undefined],
      ['Nas Beiras de Lethes', '2007', 10],
      ['Vía Nova', '2003', 11],
    ]);
    // The compilation is not the band's: it only takes part in it.
    const band = expect.objectContaining({ '@type': 'MusicGroup', '@id': `${site}/#band` });
    expect(albums.map(({ byArtist }) => byArtist)).toEqual([band, undefined, band, band]);
    expect(albums.map(({ contributor }) => contributor)).toEqual([
      undefined,
      band,
      undefined,
      undefined,
    ]);
  }
});

test('the titles of the home pages say what the band is', async ({ page }) => {
  const titles = { gl: 'Música folk galega', es: 'Música folk gallega', en: 'Galician folk music' };
  for (const { path, language } of homes) {
    await page.goto(path);
    expect((await page.title()).split(' | ')[1]).toBe(titles[language]);
  }
});

test('robots.txt lets every crawler in and leads to the sitemap', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('User-agent: *\nAllow: /\n');
  expect(robots).not.toContain('Disallow');
  expect(robots).toContain(`Sitemap: ${site}/sitemap-index.xml`);
  expect((await request.get('/sitemap-index.xml')).status()).toBe(200);
});

test('the videos page describes each video, with a still that exists', async ({
  page,
  request,
}) => {
  for (const path of ['/audiovisuais/', '/es/audiovisuales/', '/en/videos/']) {
    await page.goto(path);
    const { '@graph': videos } = await dataOf(page);
    const headings = await page.locator('article h2 span').allInnerTexts();
    expect(videos.map(({ name }) => name)).toEqual(
      headings.map((title) => title.replaceAll('"', '')),
    );
    for (const video of videos) {
      expect(video.uploadDate).toMatch(/^20\d\d-\d\d-\d\dT/);
      expect(video.duration).toMatch(/^PT\d+S$/);
      const still = await request.get(new URL(video.thumbnailUrl).pathname);
      expect(still.headers()['content-type']).toBe('image/jpeg');
    }
  }
});
