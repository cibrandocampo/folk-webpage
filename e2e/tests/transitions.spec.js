import { expect, test } from '@playwright/test';

// Runs in every page, before it is first painted.
const recordReveal = () => {
  addEventListener('pagereveal', ({ viewTransition }) => {
    const title = document.querySelector('h1');
    window.reveal = {
      transition: Boolean(viewTransition),
      types: [],
      titleTextWidth: textWidth(title),
    };
    // The page's own listener, which adds the types, runs after this one.
    viewTransition?.ready.then(() => (window.reveal.types = [...viewTransition.types]));
  });
  window.textWidth = textWidth;
  function textWidth(element) {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect().width;
  }
};

const follow = async (page, path) => {
  await page.locator(`a[href="${path}"]`).first().click();
  await expect(page).toHaveURL(path);
  await page.waitForFunction(() => window.reveal);
  return page.evaluate(() => window.reveal);
};

test.beforeEach(({ page }) => page.addInitScript(recordReveal));

test('page changes are animated according to where the visitor comes from', async ({ page }) => {
  await page.goto('/');
  for (const [path, type] of [
    ['/galeria/', 'gather'],
    ['/musica/', 'turn'],
    ['/', 'scatter'],
    ['/es/', 'still'],
  ]) {
    expect((await follow(page, path)).transition).toBe(true);
    await expect.poll(() => page.evaluate(() => window.reveal.types)).toEqual([type]);
  }
});

test('page changes end within 1.5 seconds', async ({ page }) => {
  await page.addInitScript(() => {
    addEventListener('pagereveal', async ({ viewTransition }) => {
      if (!viewTransition) return;
      await viewTransition.ready;
      window.longest = Math.max(
        ...document
          .getAnimations()
          .filter(({ effect }) => effect.pseudoElement?.startsWith('::view-transition'))
          .map(({ effect }) => effect.getComputedTiming().endTime),
      );
    });
  });
  await page.goto('/');
  for (const path of ['/galeria/', '/musica/', '/']) {
    await follow(page, path);
    await page.waitForFunction(() => window.longest);
    const longest = await page.evaluate(() => window.longest);
    expect(longest).toBeGreaterThan(0);
    expect(longest).toBeLessThanOrEqual(1500);
  }
});

test('the text has its final font from the first frame of a page change', async ({ page }) => {
  await page.goto('/galeria/');
  await page.evaluate(() => document.fonts.ready);
  const { titleTextWidth } = await follow(page, '/musica/');
  const settled = await page.evaluate(async () => {
    await document.fonts.ready;
    return window.textWidth(document.querySelector('h1'));
  });
  expect(titleTextWidth).toBe(settled);
  const loaded = await page.evaluate(() => [...document.fonts].map(({ status }) => status));
  expect(loaded).toEqual(['loaded', 'loaded']);
});

test('the site opens with an animation, but not when coming back to the home', async ({ page }) => {
  const opening = () =>
    page
      .locator('.squares i')
      .evaluateAll((squares) => squares.map((square) => getComputedStyle(square).animationName));
  await page.goto('/');
  expect(new Set(await opening()).has('none')).toBe(false);
  await follow(page, '/galeria/');
  await follow(page, '/');
  expect(new Set(await opening())).toEqual(new Set(['none']));
  // The first home was opened from outside, so going back to it finds that same origin.
  await page.goBack();
  await page.goBack();
  await expect(page).toHaveURL('/');
  expect(new Set(await opening())).toEqual(new Set(['none']));
});

test.describe('for visitors who ask for less motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('nothing is animated', async ({ page }) => {
    await page.goto('/');
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    expect((await follow(page, '/galeria/')).transition).toBe(false);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    expect((await follow(page, '/')).transition).toBe(false);
  });
});

test('the menu tells apart the current entry, the one pointed at and the rest', async ({
  page,
}) => {
  await page.goto('/galeria/');
  const look = (link) =>
    link.evaluate((element) => {
      const { backgroundColor, scale } = getComputedStyle(element, '::before');
      return { color: getComputedStyle(element).color, mark: scale === '1' && backgroundColor };
    });
  const current = page.locator('.sections a[aria-current]');
  const other = page.locator('.sections a[href="/musica/"]');
  const black = { color: 'rgb(255, 255, 255)', mark: 'rgb(0, 0, 0)' };
  const grey = { color: 'rgb(51, 51, 51)', mark: 'rgb(230, 230, 230)' };
  await expect.poll(() => look(current)).toEqual(black);
  expect((await look(other)).mark).toBe(false);
  await other.hover();
  await expect.poll(() => look(other)).toEqual(grey);
  await current.hover();
  await expect.poll(() => look(current)).toEqual(black);
  await page.mouse.move(0, 0);
  await current.focus();
  await page.keyboard.press('Tab');
  await expect.poll(() => look(page.locator('.sections a:focus'))).toEqual(grey);
});

test('the title of a section writes itself', async ({ page }) => {
  await page.addInitScript(() => {
    addEventListener('pagereveal', async ({ viewTransition }) => {
      await viewTransition?.ready;
      window.written = document
        .getAnimations()
        .filter(({ animationName }) => animationName === 'write')
        .map(({ effect }) => effect.pseudoElement);
    });
  });
  await page.goto('/');
  for (const path of ['/galeria/', '/musica/']) {
    await follow(page, path);
    await expect
      .poll(() => page.evaluate(() => window.written))
      .toEqual(['::view-transition-new(title)']);
  }
});

test('both fonts are preloaded and never replaced once the text is painted', async ({ page }) => {
  await page.goto('/galeria/');
  const { faces, preloaded } = await page.evaluate(() => ({
    faces: [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules])
      .filter((rule) => rule instanceof CSSFontFaceRule)
      .map(({ style }) => ({
        display: style.getPropertyValue('font-display'),
        file: style.getPropertyValue('src').match(/url\("?([^")]+)/)[1],
      })),
    preloaded: [...document.querySelectorAll('link[rel="preload"][as="font"]')].map((link) =>
      link.getAttribute('href'),
    ),
  }));
  expect(faces).toHaveLength(2);
  expect(faces.map(({ display }) => display)).toEqual(['optional', 'optional']);
  expect(faces.map(({ file }) => file).toSorted()).toEqual(preloaded.toSorted());
});

/** Where a part of the page is at each moment (ms) of the page change. */
const positions = (page, part, times) =>
  page.evaluate(
    ([part, times]) =>
      times.map((time) => {
        for (const animation of window.stopped) animation.currentTime = time;
        return getComputedStyle(document.documentElement, `::view-transition-group(${part})`)
          .transform;
      }),
    [part, times],
  );

test.describe('with the page change stopped', () => {
  test.beforeEach(({ page }) =>
    page.addInitScript(() => {
      addEventListener('pagereveal', async ({ viewTransition }) => {
        await viewTransition?.ready;
        if (!viewTransition) return;
        window.stopped = document.getAnimations();
        for (const animation of window.stopped) animation.pause();
      });
    }),
  );

  test('the black mark slides from one entry of the menu to the other', async ({ page }) => {
    await page.goto('/galeria/');
    await follow(page, '/contacto/');
    await page.waitForFunction(() => window.stopped);
    const [start, middle, end] = await positions(page, 'current', [0, 350, 699]);
    expect(new Set([start, middle, end]).size).toBe(3);
  });

  test('a click during the page change is not lost', async ({ page }) => {
    await page.goto('/contacto/');
    await follow(page, '/galeria/');
    await page.waitForFunction(() => window.stopped);
    const photo = await page.locator('.photos a').first().boundingBox();
    await page.mouse.click(photo.x + 50, photo.y + 50);
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');

    // The next clicks are the browser's own again: one press, one step.
    await page.locator('.photos a').first().click();
    await page.getByRole('button', { name: 'Seguinte' }).click();
    await expect(page.getByRole('dialog').locator('p')).toContainText('(2/21)');
  });

  for (const target of ['/musica/', '/es/galeria/']) {
    test(`after scrolling, ${target} is in place before its title is written`, async ({ page }) => {
      await page.goto('/galeria/');
      await page.addStyleTag({ content: 'main { min-height: 300vh }' });
      await page.evaluate(() => scrollTo(0, 900));
      await page
        .locator(`a[href="${target}"]`)
        .first()
        .evaluate((link) => link.click());
      await expect(page).toHaveURL(target);
      await page.waitForFunction(() => window.stopped);
      for (const part of ['content', 'title']) {
        const [start, written, end] = await positions(page, part, [0, 300, 1400]);
        expect(start).not.toBe(end);
        expect(written).toBe(end);
      }
    });
  }
});
