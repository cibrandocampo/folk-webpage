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

## Possible text mistakes
Not corrected; the user decides.
- gl, en: "Marruecos 2012" is Spanish ("Marrocos", "Morocco"), as on the old pages.

## Implementation evidence
| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `qa.txt` | exit 0 |
| 2 | Suite × 3 | `e2e.txt` | 279 passed three times |
| 3 | Photos, buttons, arrows, Escape, focus, no JavaScript, axe with the dialog open | `e2e.txt` | PASS |
| 4 | Metadata of the published images | `exif.txt` | none |
| 5 | Screenshots | `grid-*.png`, `viewer-*.png` | PASS |

### Decisions
- Previous and next go round the ends; the caption counts the photos and is announced when it changes.
- A press outside the viewer also closes it, in the browsers that support `closedby`.
- Pressing with Ctrl, Cmd or Shift opens the photo in another tab or window, as any link.
- On closing, the focus goes to the last photo seen, not to the first one opened.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `docs/tasks/evidence/T007/qa/qa.txt` | PASS |
| 2 | `make e2e` × 3: 279 passed each time, none skipped | `docs/tasks/evidence/T007/qa/e2e.txt` | PASS |
| 3 | 21 photos, order and captions equal to `old/` in gl, es and en; same pixels; all lazy | `docs/tasks/evidence/T007/qa/data.txt` | PASS |
| 4 | Each description, in each language, against its photo by eye: 20 of 21 right | `docs/tasks/evidence/T007/qa/shots/photos-1.png` to `photos-3.png`, `data.txt` | FAIL (B2) |
| 5 | Viewer in Chromium, Firefox and WebKit: open, arrows, round the ends, Escape, close button, press outside, focus | `docs/tasks/evidence/T007/qa/probe.txt` | PASS |
| 6 | Grid and viewer at 8 screen sizes from 320×568 to 1920×1080: no overflow, nothing cut, never over 640 px, buttons 44 px | `docs/tasks/evidence/T007/qa/probe.txt` | PASS |
| 7 | Metadata of the published images: no Exif, GPS, XMP or IPTC | `docs/tasks/evidence/T007/qa/exif.txt` | PASS |
| 8 | Look, next to `old/` | `docs/tasks/evidence/T007/qa/shots/sheet.png` | PASS |
| 9 | Two photos replaced by larger ones (3000×2000 and 2000×3000), changing only the files: suite passes and the viewer fits them | `docs/tasks/evidence/T007/qa/originals.txt`, `big.txt` | PASS |
| 10 | The tests detect faults: 7 of 11 | `docs/tasks/evidence/T007/qa/mutations.txt` | FAIL (B1, B3) |

### Blockers
- **B1**: `e2e/tests/gallery.spec.js` does not check the language, as in T006. Three faults leave the suite at 279 passed: every description in Galician on the three pages, the viewer's buttons in Galician on the three pages, and a wrong caption in Spanish ("Apóstol 2009"). Expected: checks per language that fail with each of them.
- **B2**: `frontend/src/data/gallery.ts`, photo `021` — "O grupo sentado, tocando preto do público nunha sala de pedra" (same in es and en). The band is not playing: a man standing at a microphone, in the centre, speaks or sings, while the musicians sit behind him, one with his arms crossed. Expected: a description of that, in the three languages.
- **B3**: `frontend/src/components/Gallery.astro`, `closedby="any"` — closing with a press outside is listed under Decisions but has no test: without the attribute the suite still gives 279 passed. Expected: a test that fails without it.

### Observations
- With large originals, the grid downloads the full-size file: `widths={[320, image.width]}` has nothing in between, and at 1280 px the browser needs more than 320. A step at 640 would avoid it. No effect with today's photos.
- In Firefox the page behind the open viewer still scrolls with the wheel; in Chromium and WebKit it did not.
- `mutations-interfered.txt` is a discarded run: two of my scripts overlapped in the same copy. The affected faults were repeated and only the clean results are in `mutations.txt`.

### Fix after round 1
- B1: a test per language compares every caption, three descriptions and the buttons. B2: photo 021 described again. B3: a test closes the viewer with a press outside. The four faults are now detected (`mutations.txt`).
- The grid has a 640 px step, for when the originals arrive. The page behind the viewer still scrolls with the wheel in Firefox: left so, it does no harm.
- "Marruecos 2012" and the other captions corrected, as the user asked on 2026-12-24.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1 and B3: the four faults of round 1 now make the suite fail | `docs/tasks/evidence/T007/qa/round2/mutations.txt` | PASS |
| 2 | B2: photo 021 is described right in the three languages | `docs/tasks/evidence/T007/qa/shots/photos-1.png`, `frontend/src/data/gallery.ts` | PASS |
| 3 | Captions corrected as the user asked: same events and years | `frontend/src/data/gallery.ts` | PASS |
| 4 | `make qa` | `docs/tasks/evidence/T007/qa/round2/qa.txt` | PASS |
| 5 | `make e2e` × 3: 299 passed each time, none skipped (shared with T008 and T011) | `docs/tasks/evidence/T007/qa/round2/e2e.txt` | PASS |
