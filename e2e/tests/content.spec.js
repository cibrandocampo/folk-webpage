import { expect, test } from '@playwright/test';
import { pages } from './site.js';

const videoLinks = [
  'https://vimeo.com/79663652',
  'https://vimeo.com/79175476',
  'https://vimeo.com/77670038',
  'https://vimeo.com/7211118',
  'https://vimeo.com/78149298',
];
const versions = (path) => Object.values(pages.find((page) => page.path === path).versions);
const hrefs = (links) => links.evaluateAll((all) => all.map((link) => link.getAttribute('href')));

for (const path of versions('/presentacion/')) {
  test(`${path} tells the story with its photos and videos`, async ({ page }) => {
    await page.goto(path);
    const main = page.getByRole('main');
    await expect(main.getByText('Pepe Quintas')).toBeVisible();
    await expect(main.locator('img')).toHaveCount(5);
    expect(await hrefs(main.getByRole('link'))).toEqual([
      'https://vimeo.com/78149298',
      'https://vimeo.com/7211118',
      'https://vimeo.com/77670038',
      'https://www.youtube.com/watch?v=cmLQCBhyyXc',
    ]);
  });
}

for (const path of versions('/audiovisuais/')) {
  test(`${path} plays the videos in place, one at a time, only when asked`, async ({ page }) => {
    const requests = [];
    await page.route('https://player.vimeo.com/**', (route) => {
      requests.push(route.request().url());
      return route.fulfill({ contentType: 'text/html', body: 'player' });
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    const main = page.getByRole('main');
    expect(await hrefs(main.locator('.watch'))).toEqual(videoLinks);
    expect(await hrefs(main.locator('.still'))).toEqual(videoLinks);
    expect(requests).toEqual([]);
    for (const [index, link] of videoLinks.entries()) {
      await main.locator('article').nth(index).locator('.still').click();
      await expect(main.locator('iframe')).toHaveCount(1);
      const player = main.locator('article').nth(index).locator('iframe');
      await expect(player).toBeFocused();
      const id = link.split('/').pop();
      await expect(player).toHaveAttribute(
        'src',
        `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`,
      );
    }
    await expect(main.locator('.still')).toHaveCount(4);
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
    .first()
    .click({ modifiers: ['ControlOrMeta'] });
  await expect(await opened).toHaveURL(videoLinks[0]);
  await expect(page.locator('iframe')).toHaveCount(0);
});
