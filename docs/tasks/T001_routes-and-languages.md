# T001 — Routes, languages, sitemap and 404

**Plan**: docs/plans/site-rebuild.md · **Depends on**: none

## Context
The slugs are translated, so nothing may assume the same path in two languages. The current layout does: it declares the three home pages as alternates of every page, and the sitemap pairs pages by identical path.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
The 24 pages exist as stubs with correct titles, language links and `hreflang`, all from one route map.

## Step 1 — Route map
`frontend/src/i18n/routes.ts`: section → slug per language, exactly as in the plan's Pages table, plus a typed helper that returns a section's path in a language. `frontend/src/i18n/ui.ts`: interface labels in gl, es and en; a missing label must be a type error. Section names come from the menus of `old/index.html`, `old/es/index.html` and `old/uk/index.html`, (the menu name is also each page's `h1`, even where the old heading differs), without the news entry and with the new music one (Música / Música / Music), after the discography.

## Step 2 — Pages
Generate the pages from the map (for example one `[...path].astro` with `getStaticPaths`), each with its own `<title>`, description and `h1`. Replace the three provisional home pages.

## Step 3 — Layout
`Base.astro` receives the section and writes canonical, `hreflang` (gl, es, en and `x-default` = gl) and Open Graph title, description, URL and locale from the map. Add a plain menu with `aria-current="page"` and a language switch to the same section; T003 styles them.

## Step 4 — Sitemap
Remove the `i18n` option of `@astrojs/sitemap` and add the alternates with its `serialize` hook, from the same map.

## Step 5 — 404
`frontend/src/pages/404.astro`: message and home link in each language, each block with its `lang`; `noindex`; no canonical or alternates.

## DoD
1. Lint, types and build pass.
2. 24 content pages, `404.html` and the `/uk/` redirect are generated.
3. Alternates are reciprocal: every page lists the three versions, each exists, and each lists it back; the sitemap agrees.
4. The 404 page has no canonical or alternates and has `noindex`.

## Evidence
Files under `docs/tasks/evidence/T001/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `find frontend/dist -name '*.html' \| sort` | `pages.txt` | the plan's 24 paths, plus `404.html` and `uk/index.html` |
| 3 | a small script run in a `node:26-alpine` container over `frontend/dist` | `alternates.txt` | 24 pages checked, 0 errors |
| 4 | `grep -E 'canonical\|hreflang\|noindex' frontend/dist/404.html` | `404.txt` | only the `noindex` match |

## Files
| File | Action |
|------|--------|
| `frontend/src/i18n/routes.ts`, `ui.ts` | create |
| `frontend/src/layouts/Base.astro`, `frontend/astro.config.mjs` | edit |
| `frontend/src/pages/` | replace the three home pages; add the generated pages and the 404 |
