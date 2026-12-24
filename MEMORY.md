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

## Current context

- **The band is no longer active**: the site is an archive; there is no news section.
- **Photos**: only small copies exist (640×320 in the gallery). The user is asking for the originals;
  replacing the files should be enough when they arrive.
