import { expect, test } from '@playwright/test';
import { buttonNames, homes, menuNames, pages } from './site.js';

const phone = { width: 360, height: 740 };
const menuOf = (page, language) => page.getByRole('navigation', { name: menuNames[language] });
const sections = pages.filter((page) => !homes.includes(page));

test.describe('on a phone', () => {
  test.use({ viewport: phone });

  for (const { path, language } of homes) {
    test(`${path} shows the menu without opening anything`, async ({ page }) => {
      await page.goto(path);
      await expect(menuOf(page, language).getByRole('link')).toHaveCount(7);
      await expect(page.getByRole('button')).toHaveCount(0);
    });
  }

  for (const { path, language } of sections) {
    test(`${path} opens the menu with its button and closes it with Escape`, async ({ page }) => {
      await page.goto(path);
      const button = page.getByRole('button', { name: buttonNames[language], exact: true });
      await expect(menuOf(page, language)).toBeHidden();
      await button.click();
      await expect(menuOf(page, language)).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(menuOf(page, language)).toBeHidden();
      await expect(button).toBeFocused();
    });
  }

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('the menu of a section opens and leads to another', async ({ page }) => {
      await page.goto('/galeria/');
      await page.getByRole('button', { name: 'Menú' }).click();
      await menuOf(page, 'gl').getByRole('link', { name: 'Contacto' }).click();
      await expect(page).toHaveURL('/contacto/');
    });
  });
});

for (const { path, language } of pages) {
  test(`${path} shows the menu on a wide screen`, async ({ page }) => {
    await page.goto(path);
    await expect(menuOf(page, language).getByRole('link')).toHaveCount(7);
    const button = page.getByRole('button', { name: buttonNames[language], exact: true });
    await expect(button).toHaveCount(0);
  });
}

for (const { path } of homes) {
  test(`no square covers the menu of ${path}`, async ({ page }) => {
    await page.goto(path);
    for (const width of [320, 360, 767, 768, 1280, 1920]) {
      await page.setViewportSize({ width, height: 740 });
      const covering = await page.evaluate(() => {
        const box = (element) => element.getBoundingClientRect();
        const panel = box(document.querySelector('.panel'));
        const squares = [...document.querySelectorAll('.squares > *')].map(box);
        const over = squares.filter(
          ({ left, right, top, bottom }) =>
            left < panel.right && right > panel.left && top < panel.bottom && bottom > panel.top,
        );
        return { squares: squares.length, over: over.length };
      });
      expect(covering, `at ${width} px`).toEqual({ squares: 16, over: 0 });
    }
  });
}

test('the skip link appears on focus and leads to the content', async ({ page }) => {
  await page.goto('/galeria/');
  const skip = page.getByRole('link', { name: 'Ir ao contido' });
  await expect(skip).not.toBeInViewport();
  await page.keyboard.press('Tab');
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

for (const width of [360, 768, 1280]) {
  test(`links and buttons are at least 44 px high at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      '/',
      '/en/',
      '/galeria/',
      '/en/gallery/',
      '/discografia/',
      '/musica/',
      '/audiovisuais/',
      '/contacto/',
      '/nothing-here/',
    ]) {
      await page.goto(path);
      const button = page.locator('button[popovertarget]:visible');
      if (await button.count()) await button.click();
      const small = await page
        .locator('a:visible, button:visible')
        .evaluateAll((targets) =>
          targets
            .map((target) => [target.textContent.trim(), target.getBoundingClientRect().height])
            .filter(([, height]) => height < 44),
        );
      expect(small, path).toEqual([]);
    }
  });
}
