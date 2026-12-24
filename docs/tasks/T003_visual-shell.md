# T003 — Look: background, panel, menu, fonts and home

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T002

## Context
The look is the band's image and the main thing to preserve. Reference: open `old/index.html` in a browser container (never serve or copy its code) and take screenshots of the home and of an open section.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
Home and section pages have the original look on wide screens and a comfortable version on phones.

## Step 1 — Assets
Copy to `frontend/src/assets/` only `old/images/bg-fitness.jpg` and `old/images/logo-musclegym.png`, with neutral descriptive names and without metadata (see the image rule in `frontend-patterns`). The logo is 150×125: do not show it larger. Replace the favicon with one made from the logo.

## Step 2 — Fonts
Self-host Open Sans and a handwritten title font, both under an open licence, with the licence files in the repository. The original title font must not be copied: it has no licence. Compare at least three candidates with the original title in one screenshot; check that they draw `áéíóúñüçÁÉÍÓÚÑ¿¡ª`. Choose the closest; the user has the last word.

## Step 3 — Tokens and layout
CSS custom properties in `base.css` for colour, type and spacing. Fixed full-screen background (it may be enlarged) with the fine diagonal pattern made in CSS. White square-cornered panel: logo, uppercase menu and languages on the left, content on the right. The page scrolls; no inner scroll areas. Decide whether a skip link before the menu is needed, and add it if so. Languages are written names, not flags.

## Step 4 — Home
Photo, panel with logo and menu, and 16 translucent white squares, 50 px, rotated, at positions fixed in the code, `aria-hidden`. They must not cover the menu at any width.

## Step 5 — Phone
Panel at full width. Home: menu always open. Section pages: `nav` as a native `popover` opened by a button with a text label; on wide screens CSS shows it in place.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. New tests: at 360 px the section menu opens, closes with Escape and works with JavaScript off; on the home the links are visible without opening anything; at 1280 px the menu is visible on every page.
4. Screenshots of the home and one section at 360, 768 and 1280 px, compared with `old/`.
5. Font comparison image for the user.

## Evidence
Files under `docs/tasks/evidence/T003/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e` | `e2e.txt` | the new tests are listed and pass |
| 4 | Playwright in the e2e container | `*.png` | no overflow, overlap or enlarged photo; look faithful to the original |
| 5 | Playwright in the e2e container | `fonts.png` | NEEDS USER: the user accepts the title font |

## Files
| File | Action |
|------|--------|
| `frontend/src/assets/`, `frontend/public/` | create |
| `frontend/src/layouts/`, `frontend/src/components/`, `frontend/src/styles/base.css` | create / edit |
| `e2e/tests/` | edit |

## Execution evidence
**Date**: 2026-12-24
**Files**: `frontend/src/layouts/{Base,Home,Page}.astro` · `frontend/src/components/{Logo,Menu,Squares}.astro` ·
`frontend/src/styles/base.css` — tokens, fonts · `frontend/src/assets/` — lake, logo, fonts ·
`frontend/public/` — favicon, font licences · `e2e/tests/menu.spec.js` — new tests

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | Lint, types and build | `qa.txt` | PASS |
| 2 | Suite three times in a row: 240 tests each | `e2e.txt` | PASS |
| 3 | Menu, squares, skip link, 44 px targets and background photo tests | `e2e.txt` | PASS |
| 4 | Screenshots, next to the original | `*.png`, `compare.png`, `sheet.png` | PASS |
| 5 | Title font | `fonts.png` | ACCEPTED by the user on 2026-12-24: "Nothing You Could Do" |
| 6 | The photo stays on every frame of a page change, in the production build | `frames/` (recorded with `frames.mjs`) | PASS |

### Faults found on the way
- The user saw the background blink on page changes. Astro's images decode asynchronously by default, so the
  page was painted one or two frames before the photo. The background now uses `decoding="sync"`.
- The home's framing of the photo for phones reached the sections too (all pages share the style sheet) and
  lost to the base rule on the home itself. It is now limited with `:has(> .home)`.
- The first frame of each page used fallback fonts (`font-display: swap`). Both fonts are now preloaded and
  `optional`.
- Menu links from 768 px and the 404 links were 42 px high; they are at least 44 px now.

### Decisions
- Wide layout from 48rem (768 px), so tablets get the original composition.
- The languages are inside the same popover as the sections on phones.
- A skip link on section pages (logo, seven sections and three languages come before the content).
- On phones the home shows the horizon of the photo in the strip above the panel, with smaller squares.
- The panel is centred from `100vw`, so the scrollbar of long pages does not move it between pages.
- The images were cleaned with exiftool, without re-encoding; the lake keeps its colour profile.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | Lint, types and build (`make qa`, exit 0) | `docs/tasks/evidence/T003/qa/round3/qa.txt` | PASS |
| 2 | `make e2e` three times: 247 passed each, none skipped, exit 0 | `docs/tasks/evidence/T003/qa/round3/e2e.txt` | PASS |
| 3 | Targets of 44 px, squares clear of the panel at 10 window sizes, no sideways scroll, panel in the same place on home and sections | `docs/tasks/evidence/T003/qa/round3/probe.txt` | PASS |
| 4 | Background: no dark frame in 36 page changes | `docs/tasks/evidence/T003/qa/round3/frames.txt` | PASS |
| 5 | Fonts: no frame in fallback fonts in 36 page changes (28 of 36 without the fix), recorded with reduced motion | `docs/tasks/evidence/T003/qa/round3/fonts-current.txt`, `fonts-before.txt` | PASS |
| 6 | Look next to `old/` (screenshots of the previous version; the layout has only grown 12 px since) | `docs/tasks/evidence/T003/qa/shots/sheet-*.png` | PASS |
| 7 | Seven faults in menu, squares, skip link, targets, photo and framing turn the suite red | `docs/tasks/evidence/T003/qa/round2/mutations.txt` | PASS |
| 8 | The font fault turns the suite red | `docs/tasks/evidence/T004/qa/mutations.txt` | FAIL |

### Blockers
- **B1**: `e2e/tests/transitions.spec.js`, "the text has its final font from the first frame of a page change" —
  expected: it fails with the fault the user reported. Found: with `font-display: swap` and no preload, as before
  the fix, the suite gives 247 passed, exit 0, although the recording shows the flash in 28 of 36 page changes.
  It passes too with `optional` and no preload. The fix works; its test does not protect it. Make the test fail
  in both cases and keep that run as evidence.

### Fix after round 1
- B1: a new test requires both fonts to be `optional` and preloaded. It fails with `swap` and with no preload (`docs/tasks/evidence/T004/mutations.txt`).

## QA — APPROVED (round 2)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: the suite fails with `swap` and no preload, and with `optional` and no preload (exit 2) | `docs/tasks/evidence/T003/qa/round4/mutations.txt` | PASS |
| 2 | Lint, types and build (`make qa`, exit 0) | `docs/tasks/evidence/T003/qa/round4/qa.txt` | PASS |
| 3 | `make e2e` three times: 251 passed each, none skipped, exit 0 | `docs/tasks/evidence/T003/qa/round4/e2e.txt` | PASS |

The other checks of round 1 were not repeated: these changes do not touch them.

### Observations
- The font test reads the declared rules (`optional` and preload), not the painted frames: a flash with another
  cause would need a recording like the one of round 1.
