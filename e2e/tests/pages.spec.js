import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { pages } from './site.js';

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test('the sitemap lists the 24 pages', () => {
  expect(pages).toHaveLength(24);
});

for (const { path, language, versions } of pages) {
  test.describe(path, () => {
    test('answers in its language with one main heading', async ({ page }) => {
      const response = await page.goto(path);
      expect(response.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.locator('h1')).toHaveCount(1);
    });

    test('declares its three language versions', async ({ page }) => {
      await page.goto(path);
      const declared = await page
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((links) =>
          Object.fromEntries(links.map((link) => [link.hreflang, new URL(link.href).pathname])),
        );
      expect(declared).toEqual({ ...versions, 'x-default': versions.gl });
    });

    test('loads without errors or third-party requests', async ({ page, baseURL }) => {
      const problems = [];
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(message.text());
      });
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('request', (request) => {
        const { protocol, origin } = new URL(request.url());
        if (protocol.startsWith('http') && origin !== baseURL) problems.push(request.url());
      });
      await page.goto(path, { waitUntil: 'networkidle' });
      expect(problems).toEqual([]);
    });

    test('decodes the background photo together with the page', async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('.backdrop img')).toHaveAttribute('decoding', 'sync');
    });

    test('never scrolls sideways', async ({ page }) => {
      await page.goto(path);
      for (const width of [320, 768, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        const content = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(content, `at ${width} px`).toBeLessThanOrEqual(width);
      }
    });

    test('has no accessibility violations', async ({ page }) => {
      await page.goto(path);
      for (const width of [360, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze();
        const found = violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`);
        expect(found, `at ${width} px`).toEqual([]);
      }
    });
  });
}

test('the photo fills the window behind a section on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/galeria/');
  const box = await page.locator('.backdrop img').boundingBox();
  expect(box).toEqual({ x: 0, y: 0, width: 360, height: 740 });
});
