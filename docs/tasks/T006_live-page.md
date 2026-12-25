# T006 — Live: members and photos

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T003

## Context
The old section is a carousel of twelve 150×150 pictures: six members with their instruments and six live photos with a name. Its `alt` texts are the theme's placeholders.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
The page shows the last line-up, the live photos and the past members in the three languages.

## Step 1 — Data
`frontend/src/data/members.ts`: names, picture and instruments, with the instrument names in each language as in the old pages. The six live photos keep their captions. List possible mistakes under `## Possible text mistakes` in this file, without correcting them; the English page already has one, "Drumps".

## Step 2 — Page
A responsive grid instead of the carousel, pictures at 150 px at most, real `alt` texts.

## Step 3 — Past members
A short list without pictures, after the last line-up: Pepe Quintas (electric bass, voice), Pepa Rodríguez (clarinet, percussion, voice), Lucía Rodríguez (flute, voice), Carlos Campos (violin), Felipe Rodicio (violin). Translate the instruments.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. Six members, six photos and five past members in each language; no placeholder `alt`.
4. Screenshots of the page at 360, 768 and 1280 px, compared with `old/`.
5. The user confirms the names and instruments of the past members, and the list of possible mistakes.

## Evidence
Files under `docs/tasks/evidence/T006/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e`; `grep -riE 'john\|johanee' frontend/dist` | `live.txt` | tests pass; grep finds nothing |
| 4 | Playwright in the e2e container | `*.png` | no overflow, overlap or enlarged photo; look faithful to the original |
| 5 | — | `this file` | NEEDS USER |

## Files
| File | Action |
|------|--------|
| `frontend/src/data/members.ts` | create |
| page, components and `frontend/src/assets/` | create / edit |
| `e2e/tests/` | edit |

## Possible text mistakes
Not corrected; the user decides.
- en: "Drumps" (Drums). It also shows in the descriptions of two pictures.
- es, en: the caption "Pablo e Josele" is in Galician on every version, as on the old pages.

## Implementation evidence
| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `qa.txt` | exit 0 |
| 2 | Suite × 3 | `e2e.txt` | see file |
| 3 | Six members, six photos, five past members; no placeholder `alt` | `e2e.txt`, `live.txt` | PASS |
| 4 | Screenshots | `*.png` | PASS |
| 5 | The user confirms the past members and the mistakes | — | NEEDS USER |

### Decisions
- Two rows of three pictures from 768 px, instead of four and two. On phones, two columns.
- Each picture is described with the name and the instrument played in it.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `docs/tasks/evidence/T006/qa/qa.txt` | PASS |
| 2 | `make e2e` × 3: 265 passed each time, none skipped | `docs/tasks/evidence/T006/qa/e2e.txt` | PASS |
| 3 | Names, instruments, captions and their order equal to `old/` in gl, es and en; past members as in Step 3 | `docs/tasks/evidence/T006/qa/data.txt` | PASS |
| 4 | Descriptions compared with the 12 pictures by eye; no placeholder in the build | `docs/tasks/evidence/T006/qa/shots/pictures.png`, `data.txt` | PASS |
| 5 | Headings and lists in the accessibility tree: one `h1`, seven `h2` | `docs/tasks/evidence/T006/qa/probe.txt` | PASS |
| 6 | 75 widths from 320 to 1920 px in each language: pictures 150 px at most and square, no overflow or overlap | `docs/tasks/evidence/T006/qa/probe.txt` | PASS |
| 7 | Images: same pixels as `old/`, no Exif, XMP or IPTC | `docs/tasks/evidence/T006/qa/data.txt` | PASS |
| 8 | Look, next to `old/` | `docs/tasks/evidence/T006/qa/shots/sheet.png` | PASS |
| 9 | The checks detect faults: 6 of 9 | `docs/tasks/evidence/T006/qa/mutations.txt`, `mutations-language.txt` | FAIL (B1) |
| 10 | The user confirms the past members and the list of possible mistakes | — | NEEDS USER |

### Blockers
- **B1**: `e2e/tests/content.spec.js`, test "shows the musicians, the live photos and the past members" — it does not check the language of the instruments, which Step 1 asks for. With `nameOf` in `frontend/src/components/Live.astro` always returning the Galician name, the English and Spanish pages are wrong and the suite still gives 265 passed. Expected: a check per language that fails with that fault, for example the instruments of the first musician (Frauta… / Flauta travesera… / Flute…) and the title of the past members.

### Observations
- A wrong name on one member, or a wrong instrument word in the data, is not detected either. The data is right today (row 3).
- Between 648 and 760 px wide the grid has four columns, so each group of six is split 4 + 2; the decision above mentions only two and three columns.
- The picture "Pablo e Josele" is described as "Violín", but the second musician is playing a wind instrument.
- "Drumps" is now also in two new descriptions (already listed for the user).

### Fix after round 1
- B1: a test per language compares every name and instrument, and the past members. It fails with instruments always in Galician and with one wrong word (`mutations.txt`).
- Three columns from 480 px and two below it, so the six pictures always fill their rows. The photo of two musicians names both instruments.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: the new tests fail with the instruments, or the past members' title, always in Galician; also with one wrong name and one wrong instrument word | `docs/tasks/evidence/T006/qa/round2/mutations.txt` | PASS |
| 2 | `make qa` | `docs/tasks/evidence/T006/qa/round2/qa.txt` | PASS |
| 3 | `make e2e` × 3: 268 passed each time, none skipped | `docs/tasks/evidence/T006/qa/round2/e2e.txt` | PASS |
| 4 | Data still equal to `old/`; the only description changed is the one of the two musicians | `docs/tasks/evidence/T006/qa/round2/data.txt` | PASS |
| 5 | New grid, 75 widths from 320 to 1920 px in each language: two columns up to 472 px and three from 480 px; pictures 150 px at most, no overflow or overlap | `docs/tasks/evidence/T006/qa/round2/probe.txt`, `shots/sheet.png` | PASS |
| 6 | The user confirms the past members and the list of possible mistakes | — | NEEDS USER |

### Observations
- In the picture "Pablo e Josele" the second instrument looks like a clarinet, but it is cut off at the edge: the user can confirm it with the rest.
