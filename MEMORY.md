# MEMORY — folk-webpage

> See `.claude/skills/memory-conventions/SKILL.md` for what to record here.

## Architecture decisions

- **Neutral repository name**: the band's name stays out of the repository's name, description and
  documents. **Why**: searches must lead to the band's domain, not to GitHub. **Date**: 2026-12.
- **`old/` is never committed**: it contains a commercial theme and server leftovers. **Date**: 2026-12.

## Gotchas

- **Dependencies**: ESLint stays on 9 because `eslint-plugin-jsx-a11y` does not accept 10;
  `eslint-plugin-astro` stays on 1 because 2 and later need ESLint 10. TypeScript stays on 6 because
  `@astrojs/check` does not accept 7.
- **Images decode late by default**: Astro writes `decoding="async"`, so an image present on every page (the
  background) blinks on each page change. It needs `decoding="sync"`. Settled screenshots do not show it:
  record the frames of the navigation.
- **Fonts blink the same way**: with `font-display: swap` each page change paints a frame in fallback fonts,
  even when cached. Preload them and use `optional`.
- **The CSS build drops nameless animations**: `animation: 1s both` with the name set in another rule becomes
  `none`. Use the longhands or repeat the name.
- **One style sheet for all pages**: every section comes from the same route file, so a `:global()` rule in one
  layout reaches the others. Limit it with `:has()`.
- **A page in transition takes no clicks**: view transitions send them to `<html>` until the animation ends. `Base.astro`
  ends it and passes the click on.
- **Vimeo's player sometimes stays on its spinner**: it is Vimeo's anti-robot check, not the video or this site;
  it also happens on player.vimeo.com alone, and more likely behind a VPN. All five videos were seen playing on
  2026-12-24.

## Current context

- **The band is no longer active**: the site is an archive; there is no news section.
- **Photos**: only small copies exist (640×320 in the gallery). The user is asking for the originals;
  replacing the files should be enough when they arrive.
