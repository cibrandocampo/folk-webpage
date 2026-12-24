# T007 — Gallery

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T003

## Context
21 photos of 640×320 with a caption (event and year). The user is looking for the originals, so replacing the files must be enough to improve them.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
A grid of photos that open large, with previous and next.

## Step 1 — Data
`frontend/src/data/gallery.ts` with the 21 photos in the order of the old page and their captions per language (compare the three old pages). `alt` describes what is seen, in each language.

## Step 2 — Grid and viewer
Lazy-loaded responsive grid. Each photo opens in a native `<dialog>` with caption, previous, next and close; arrow keys and Escape work; focus returns to the photo. Without JavaScript each photo links to an image made with `getImage()`, not to the source file. Never larger than the original.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. Tests: 21 photos per language; open, move with buttons and arrows, close with Escape, focus returns; with JavaScript off the link opens the image; axe with the dialog open.
4. The published photos carry no EXIF data.
5. Screenshots of the grid and the open viewer at 360, 768 and 1280 px, compared with `old/`.

## Evidence
Files under `docs/tasks/evidence/T007/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e` | `e2e.txt` | the new tests are listed and pass |
| 4 | `exiftool` or `exiv2` in a container over `frontend/dist` | `exif.txt` | no camera, date or location data |
| 5 | Playwright in the e2e container | `*.png` | no overflow, overlap or enlarged photo; look faithful to the original |

## Files
| File | Action |
|------|--------|
| `frontend/src/data/gallery.ts`, gallery component | create |
| `frontend/src/assets/gallery/` | create |
| `e2e/tests/` | edit |
