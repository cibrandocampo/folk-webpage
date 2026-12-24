import { expect, test } from '@playwright/test';
import { languageNames, menuNames, pages } from './site.js';

for (const { path, versions } of pages) {
  test(`the language switch of ${path} stays in the section`, async ({ page }) => {
    for (const [language, target] of Object.entries(versions)) {
      await page.goto(path);
      await page.getByRole('link', { name: languageNames[language], exact: true }).click();
      await expect(page).toHaveURL(target);
    }
  });
}

for (const { path, language } of pages.filter(({ path }) => /^\/(\w\w\/)?$/.test(path))) {
  const sections = pages.filter((page) => page.language === language && page.path !== path);
  const menuLinks = (page) =>
    page.getByRole('navigation', { name: menuNames[language] }).getByRole('link');

  test(`the menu of ${path} leads to every section`, async ({ page }) => {
    await page.goto(path);
    const targets = await menuLinks(page).evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    );
    expect(targets.toSorted()).toEqual(sections.map((section) => section.path).toSorted());
  });

  test(`the menu of ${path} marks only the current section`, async ({ page }) => {
    for (const section of sections) {
      await page.goto(section.path);
      const marked = await menuLinks(page).evaluateAll((links) =>
        links
          .filter((link) => link.getAttribute('aria-current') === 'page')
          .map((link) => link.getAttribute('href')),
      );
      expect(marked).toEqual([section.path]);
    }
  });

  test(`the menu of ${path} works with the keyboard`, async ({ page }) => {
    await page.goto(path);
    const first = menuLinks(page).first();
    const target = await first.getAttribute('href');
    for (let presses = 0; presses < 10; presses++) {
      await page.keyboard.press('Tab');
      if (await first.evaluate((link) => link === document.activeElement)) break;
    }
    await expect(first).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(target);
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test(`the menu of ${path} works`, async ({ page }) => {
      await page.goto(path);
      const first = menuLinks(page).first();
      const target = await first.getAttribute('href');
      await first.click();
      await expect(page).toHaveURL(target);
    });
  });
}

test('the old English address leads to the new one', async ({ page }) => {
  await page.goto('/uk/');
  await expect(page).toHaveURL('/en/');
});

test('an unknown address shows the 404 page in the three languages', async ({ page }) => {
  const response = await page.goto('/en/nothing-here/');
  expect(response.status()).toBe(404);
  for (const [language, home] of Object.entries({ gl: '/', es: '/es/', en: '/en/' })) {
    await expect(page.locator(`section[lang="${language}"] a`)).toHaveAttribute('href', home);
  }
});
