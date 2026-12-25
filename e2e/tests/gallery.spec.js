import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { pages } from './site.js';

const { versions } = pages.find((page) => page.path === '/galeria/');
/** Per language: how many photos in a row carry each caption, some descriptions, the buttons. */
const words = {
  gl: {
    captions: {
      'Festival FIDO 2013': 5,
      'Museo da Limia 2013': 2,
      'Lorient 2012': 5,
      'Marrocos 2012': 2,
      'Quintana 2012': 3,
      'Apóstolo 2009': 3,
      'Inauguración do Auditorio de Celanova': 1,
    },
    descriptions: [
      /^O escenario ao lonxe/,
      /^Violinista e clarinetista/,
      /^Cinco músicos sentados/,
    ],
    buttons: ['Anterior', 'Seguinte', 'Pechar'],
  },
  es: {
    captions: {
      'Festival FIDO 2013': 5,
      'Museo da Limia 2013': 2,
      'Lorient 2012': 5,
      'Marruecos 2012': 2,
      'Quintana 2012': 3,
      'Apóstol 2009': 3,
      'Inauguración del Auditorio de Celanova': 1,
    },
    descriptions: [
      /^El escenario a lo lejos/,
      /^Violinista y clarinetista/,
      /^Cinco músicos sentados en el/,
    ],
    buttons: ['Anterior', 'Siguiente', 'Cerrar'],
  },
  en: {
    captions: {
      'Festival FIDO 2013': 5,
      'Museo da Limia 2013': 2,
      'Lorient 2012': 5,
      'Morocco 2012': 2,
      'Quintana 2012': 3,
      'Festivities of the Apostle 2009': 3,
      'Opening of the Celanova Auditorium': 1,
    },
    descriptions: [/^The stage from afar/, /^A violinist and/, /^Five musicians seated/],
    buttons: ['Previous', 'Next', 'Close'],
  },
};

for (const [language, path] of Object.entries(versions)) {
  test(`${path} shows 21 photos, with captions and descriptions in its language`, async ({
    page,
  }) => {
    const { captions, descriptions, buttons } = words[language];
    await page.goto(path);
    await expect(page.locator('.photos p')).toHaveText(
      Object.entries(captions).flatMap(([caption, times]) => Array(times).fill(caption)),
    );
    const shown = await page
      .locator('.photos img')
      .evaluateAll((all) => all.map((image) => image.alt));
    expect(new Set(shown).size).toBe(21);
    expect(shown).not.toContain('');
    [0, 9, 20].forEach((photo, index) => expect(shown[photo]).toMatch(descriptions[index]));
    const names = await page
      .locator('#viewer button')
      .evaluateAll((all) => all.map((button) => button.getAttribute('aria-label')));
    expect(names).toEqual(buttons);
  });
}

test.describe('the viewer', () => {
  const viewer = (page) => page.getByRole('dialog');
  const open = async (page, index) => {
    await page.goto('/galeria/');
    await page.locator('.photos a').nth(index).click();
    await expect(viewer(page)).toBeVisible();
  };

  test('moves with the buttons and the arrow keys, round the ends', async ({ page }) => {
    await open(page, 0);
    const caption = viewer(page).locator('p');
    await expect(caption).toHaveText('Festival FIDO 2013 (1/21)');
    await page.getByRole('button', { name: 'Seguinte' }).click();
    await expect(caption).toHaveText('Festival FIDO 2013 (2/21)');
    await page.getByRole('button', { name: 'Anterior' }).click();
    await page.keyboard.press('ArrowLeft');
    await expect(caption).toHaveText('Inauguración do Auditorio de Celanova (21/21)');
    await page.keyboard.press('ArrowRight');
    await expect(caption).toHaveText('Festival FIDO 2013 (1/21)');
  });

  test('shows the large photo with its description, never enlarged', async ({ page }) => {
    await open(page, 2);
    const large = viewer(page).locator('img');
    const link = page.locator('.photos a').nth(2);
    await expect(large).toHaveAttribute('alt', await link.locator('img').getAttribute('alt'));
    await expect.poll(() => large.evaluate((image) => image.naturalWidth)).toBe(640);
    expect((await large.boundingBox()).width).toBe(640);
  });

  test('closes with Escape or its button, and the focus goes to the photo', async ({ page }) => {
    await open(page, 3);
    await page.keyboard.press('Escape');
    await expect(viewer(page)).toBeHidden();
    await expect(page.locator('.photos a').nth(3)).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowRight');
    await page.getByRole('button', { name: 'Pechar' }).click();
    await expect(viewer(page)).toBeHidden();
    await expect(page.locator('.photos a').nth(4)).toBeFocused();
  });

  test('closes with a press outside', async ({ page }) => {
    await open(page, 0);
    await page.mouse.click(5, 5);
    await expect(viewer(page)).toBeHidden();
  });

  for (const [width, height] of [
    [320, 568],
    [740, 360],
    [1280, 800],
  ]) {
    test(`fits whole and is accessible at ${width}×${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await open(page, 0);
      // Once it has faded in: the colours of an animation in progress are not the real ones.
      await viewer(page).evaluate((dialog) =>
        Promise.all(dialog.getAnimations().map(({ finished }) => finished)),
      );
      await expect
        .poll(() => viewer(page).evaluate((dialog) => dialog.scrollHeight - dialog.clientHeight))
        .toBe(0);
      const { violations } = await new AxeBuilder({ page }).include('dialog').analyze();
      expect(violations).toEqual([]);
    });
  }

  test('ctrl-click opens the photo in another tab', async ({ page, context }) => {
    await page.goto('/galeria/');
    const opened = context.waitForEvent('page');
    await page
      .locator('.photos a')
      .first()
      .click({ modifiers: ['ControlOrMeta'] });
    await opened;
    await expect(page.locator('#viewer')).toBeHidden();
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('each photo is a link to its large version', async ({ page }) => {
    await page.goto('/galeria/');
    const target = await page.locator('.photos a').first().getAttribute('href');
    const response = await page.goto(target);
    expect(response.headers()['content-type']).toMatch(/^image\//);
  });
});
