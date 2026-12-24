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

## Execution evidence
**Date**: 2026-12-24
**Files**: `frontend/src/i18n/routes.ts`, `ui.ts` — route map and labels · `frontend/src/layouts/Base.astro`,
`Page.astro` — document head; menu and language switch · `frontend/src/pages/[...path].astro`, `404.astro` ·
`frontend/astro.config.mjs` — sitemap alternates and `/uk/` from the map · `frontend/eslint.config.js`

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | Lint, types and build | `qa.txt` | PASS |
| 2 | Generated pages | `pages.txt` | PASS |
| 3 | Reciprocal alternates and sitemap (`alternates.mjs`) | `alternates.txt` | PASS |
| 4 | 404 page | `404.txt` | PASS |
| 5 | A page outside the route map (added to a copy) stops the build | `guard.txt` | PASS (exit 1) |

### Decisions
- The English menu keeps the band's own names ("On the Stage", "Audiovisual"); only the slugs are plain.
- A page without a section (the 404) gets `noindex` and no canonical or alternates from the layout itself.
- The build fails if a page is not in the route map: a `check-routes` hook in `astro.config.mjs`, because
  the sitemap integration only logs errors (B1 of the first QA round).
- ESLint did not read `.ts` files; it does now. The type checker covers undefined and mistyped names.
- Page descriptions are new texts, provisional until T009.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | Lint, types and build (`make qa`, exit 0) | `docs/tasks/evidence/T001/qa/qa.txt` | PASS |
| 2 | 24 content pages, `404.html` and `uk/index.html`; nothing else but the sitemap | `docs/tasks/evidence/T001/qa/files.txt` | PASS |
| 3 | Independent check against values typed from the plan and the old menus: titles, `h1`, canonical, reciprocal alternates, sitemap, Open Graph, menu, language switch, 404, `/uk/` | `docs/tasks/evidence/T001/qa/check.txt` (`check.mjs`) | PASS |
| 4 | 404 has `noindex` and no canonical or alternates | `docs/tasks/evidence/T001/qa/404.txt` | PASS |
| 5 | A missing label is a type error (label removed in a throwaway copy) | `docs/tasks/evidence/T001/qa/guards.txt` | PASS |
| 6 | A page missing from the route map fails the build (recorded decision) | `docs/tasks/evidence/T001/qa/guards.txt` | FAIL |

The end-to-end suite (T002) and the styles (T003) do not exist yet: no regression suite was run and no screenshots were taken.

### Blockers
- **B1**: `frontend/astro.config.mjs:22` — expected, as "Decisions" states: a page outside the route map
  fails the build. Found: `@astrojs/sitemap` catches anything `serialize` throws, logs it and returns, so
  the build exits 0 **and writes no sitemap at all**; `make qa` and CI would stay green. Reproduced by adding
  `src/pages/extra.astro` to a copy: `build exit=0`, no `sitemap-*.xml` (`qa/guards.txt`). Make the build
  really exit non-zero in that case (a check outside `serialize`, for example in an `astro:build:done`
  hook), and add the reproduction with its exit code to the evidence.

### Observations
- `docs/tasks/T001` evidence did not exercise that decision, which is why the claim went unnoticed.
- There is no skip link before the menu; worth deciding in T003, where the shell is built.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: a page outside the route map stops the build, at the root and nested (exit 1, "Pages missing from the route map"); control build exits 0 | `docs/tasks/evidence/T001/qa/round2/b1.txt` | PASS |
| 2 | Lint, types and build (`make qa`, exit 0) | `docs/tasks/evidence/T001/qa/round2/qa.txt` | PASS |
| 3 | 24 content pages, `404.html`, `uk/index.html` and the sitemap; same file list as round 1 | `docs/tasks/evidence/T001/qa/round2/files.txt` | PASS |
| 4 | Independent check of heads, reciprocal alternates, sitemap, menus, 404 and `/uk/`: 24 pages, 0 errors | `docs/tasks/evidence/T001/qa/round2/check.txt` | PASS |
| 5 | 404 has `noindex` and no canonical or alternates | `docs/tasks/evidence/T001/qa/round2/404.txt` | PASS |
| 6 | A missing label is a type error (exit 1) | `docs/tasks/evidence/T001/qa/round2/guards.txt` | PASS |

The end-to-end suite (T002) and the styles (T003) do not exist yet: no regression suite was run and no screenshots were taken.

### Observations
- In `round2/guards.txt` the "nested page" case fails on a wrong import in the QA fixture, not on the guard; `b1.txt` has the valid run.
