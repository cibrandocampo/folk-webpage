import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { pages } from './site.js';

const { versions } = pages.find((page) => page.path === '/musica/');
const playlist = 'playlist/3dpqAueMAV6EOjHWRlagFe';
const albums = {
  2013: 'album/2OUY6GiscuWRKjP39CsBMI',
  2007: 'album/4vcWQCjNBRc4Ef2nU29KC4',
  2003: 'album/4al2vADEN7ZBBW6fFZP8tY',
};
const addresses = [playlist, albums[2013], albums[2007], albums[2003]];
const embed = (path) => `https://open.spotify.com/embed/${path}`;

/** Spotify answers with an empty page; returns the list of what is asked of it. */
const stub = async (page) => {
  const asked = [];
  await page.route(/spotify|scdn/, (route) => {
    asked.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: '<title>stub</title>' });
  });
  return asked;
};
const load = (page) => page.locator('#load').click();

for (const [language, path] of Object.entries(versions)) {
  test(`${path} asks nothing of Spotify until its player is opened`, async ({ page }) => {
    const asked = await stub(page);
    await page.goto(path, { waitUntil: 'networkidle' });
    await expect(page.locator('iframe, audio')).toHaveCount(0);
    expect(asked).toEqual([]);
    await load(page);
    await expect(page.locator('iframe')).toHaveAttribute('src', embed(playlist));
    await expect.poll(() => asked).toEqual([embed(playlist)]);
  });

  test(`${path} explains the player in its language`, async ({ page }) => {
    await page.goto(path);
    const [button, best, choose, open] = {
      gl: ['Abrir o reprodutor', 'Os mellores temas', 'Escolle que escoitar', 'Abrir en Spotify'],
      es: ['Abrir el reproductor', 'Los mejores temas', 'Elige qué escuchar', 'Abrir en Spotify'],
      en: ['Open the player', 'The best tracks', 'Choose what to listen to', 'Open in Spotify'],
    }[language];
    await expect(page.locator('#load')).toHaveText(button);
    await expect(page.locator('#chosen')).toHaveText(best);
    await expect(page.locator('main h2')).toHaveText(choose);
    await expect(page.locator('#open')).toHaveText(open);
    await expect(page.locator('.note')).toContainText('30');
    await expect(page.locator('.note')).toContainText('cookies');
  });
}

test('each choice switches the one player and the link, and is marked', async ({ page }) => {
  await stub(page);
  await page.goto('/musica/');
  await load(page);
  const choices = page.locator('a[data-path]');
  await expect(choices).toHaveCount(4);
  for (const index of [1, 2, 3, 0]) {
    await choices.nth(index).click();
    await expect(page.locator('iframe')).toHaveCount(1);
    await expect(page.locator('iframe')).toHaveAttribute('src', embed(addresses[index]));
    await expect(page.locator('iframe')).toHaveAttribute('title', /^Reprodutor de Spotify: .+/);
    await expect(page.locator('#open')).toHaveAttribute(
      'href',
      `https://open.spotify.com/${addresses[index]}`,
    );
    await expect(page.locator('[aria-current="true"][data-path]')).toHaveCount(1);
    await expect(choices.nth(index)).toHaveAttribute('aria-current', 'true');
  }
});

test('choosing before opening the player does not open it', async ({ page }) => {
  const asked = await stub(page);
  await page.goto('/musica/');
  await page.locator('a[data-key="2007"]').click();
  await expect(page.locator('#chosen')).toHaveText('Nas Beiras de Lethes');
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(asked).toEqual([]);
  await load(page);
  await expect(page.locator('iframe')).toHaveAttribute('src', embed(albums[2007]));
});

for (const [year, album] of Object.entries(albums)) {
  test(`the ${year} record's Listen button arrives with it chosen`, async ({ page }) => {
    const asked = await stub(page);
    await page.goto('/discografia/');
    await page.locator(`article[id="${year}"] .listen`).click();
    await expect(page).toHaveURL(`/musica/#${year}`);
    await expect(page.locator(`a[data-key="${year}"]`)).toHaveAttribute('aria-current', 'true');
    expect(asked).toEqual([]);
    await load(page);
    await expect(page.locator('iframe')).toHaveAttribute('src', embed(album));
  });
}

test('choosing what is already chosen does not restart it', async ({ page }) => {
  await stub(page);
  await page.goto('/musica/');
  await load(page);
  await page.locator('iframe').evaluate((frame) => (frame.dataset.same = 'yes'));
  await page.locator('a[data-path]').first().click();
  await expect(page.locator('iframe')).toHaveAttribute('data-same', 'yes');
});

test('on a phone, choosing brings the player into view', async ({ page }) => {
  await stub(page);
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/musica/');
  await load(page);
  await page.locator('a[data-key="2003"]').click();
  await expect(page.locator('iframe')).toBeInViewport({ ratio: 0.9 });
});

test('ctrl-click opens the choice on Spotify in another tab', async ({ page, context }) => {
  await context.route(/spotify/, (route) => route.fulfill({ body: 'stub' }));
  await page.goto('/musica/');
  const opened = context.waitForEvent('page');
  await page.locator('a[data-key="2013"]').click({ modifiers: ['ControlOrMeta'] });
  await opened;
  await expect(page.locator('#chosen')).toHaveText('Os mellores temas');
});

test('opening the player moves nothing and takes the focus', async ({ page }) => {
  await stub(page);
  await page.goto('/musica/');
  const heading = page.locator('main h2');
  const before = await heading.boundingBox();
  await load(page);
  await expect(page.locator('iframe')).toBeFocused();
  expect(await heading.boundingBox()).toEqual(before);
  const { violations } = await new AxeBuilder({ page }).exclude('iframe').analyze();
  expect(violations).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('every choice is a link to Spotify', async ({ page }) => {
    await page.goto('/musica/');
    await expect(page.locator('#load')).toBeHidden();
    const links = await page.locator('a[data-path]').evaluateAll((all) => all.map((a) => a.href));
    expect(links).toEqual(addresses.map((path) => `https://open.spotify.com/${path}`));
  });
});
