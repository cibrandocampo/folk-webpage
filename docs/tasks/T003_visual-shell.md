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
