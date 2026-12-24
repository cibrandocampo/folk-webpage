# T005 — Presentation, videos and contact

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T003

## Context
Three pages of text, images and links. The band's texts are kept word for word in each language (`old/index.html`, `old/es/index.html`, `old/uk/index.html`).

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
The three pages are complete in the three languages.

## Step 1 — Content
Markdown per language in an Astro content collection for the texts; a missing translation must fail the build. Fix only spacing and markup faults that the browser would hide. List any other possible mistake in this file under `## Possible text mistakes`, with language and quote; do not correct it. In this file write `[name]` instead of the band's name.

## Step 2 — Presentation
Text and images of the first section, with its video links. Add in our own words, in the three languages: the two founders, Pepe Quintas and Sindo Otero; that the name comes from the Roman camp of Aquis Querquennis; and the demo recorded in May 2001 at Radio Galega's studios in Santiago de Compostela. List the new sentences under `## New texts`.

## Step 3 — Videos
The five videos with title and still image. Pressing the still replaces it with Vimeo's player (`dnt=1`), one at a time; nothing is requested from Vimeo before that (asked by the user on 2026-12-24; before, plain links). Below each, a link to open it on Vimeo; without JavaScript the still is that link too. Reuse the still images of the old page.

## Step 4 — Contact
Name, phone and email from `frontend/src/data/contact.ts` (`tel:` and `mailto:`), and small text links to Spotify, Instagram, Facebook and Wikipedia from `frontend/src/data/links.ts`. The email in `old/` is out of date: do not use it. No QR code and no social links on any other page (Spotify also goes on the discography and the music page: T008, T011).

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. The texts match the old ones: compare the visible text of each page and language with its section in `old/`.
4. The old email is nowhere in the build, and social links are only on contact.
5. Every external link answers.
6. Screenshots of the three pages at 360, 768 and 1280 px, compared with `old/`.
7. The user reviews the new sentences and the list of possible mistakes, and plays the five videos: Vimeo blocks automated browsers, so the tests replace its player with a stub.

## Evidence
Files under `docs/tasks/evidence/T005/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | a script in a `node:26-alpine` container | `text-diff.txt` | only: spacing; the listed new texts; the `h1`; on contact, the new email and the QR and its caption removed; on videos, the "watch online" links reworded |
| 4 | `grep -rlE 'hotmail\|facebook\|instagram' frontend/dist` | `contact.txt` | only the three contact pages, by their social links; no `hotmail` |
| 5 | `curl` on each | `links.txt` | 200 for all |
| 6 | Playwright in the e2e container | `*.png` | no overflow, overlap or enlarged photo; look faithful to the original |
| 7 | — | `this file` | NEEDS USER |

## Files
| File | Action |
|------|--------|
| `frontend/src/content/`, `frontend/src/content.config.ts`, `frontend/src/data/videos.ts` | create |
| `frontend/src/pages/`, `frontend/src/components/`, `frontend/src/assets/` | create / edit |
| `e2e/tests/` | edit |

## New texts
Approved by the user on 2026-12-24 (shown in Galician; the other two say the same):
- gl: Fundárono Pepe Quintas e Sindo Otero, e o nome vén do campamento romano de Aquis Querquennis, en Bande. En maio de 2001 gravaron a súa primeira maqueta nos estudos da Radio Galega, en Santiago de Compostela.
- es: Lo fundaron Pepe Quintas y Sindo Otero, y el nombre viene del campamento romano de Aquis Querquennis, en Bande. En mayo de 2001 grabaron su primera maqueta en los estudios de la Radio Galega, en Santiago de Compostela.
- en: It was founded by Pepe Quintas and Sindo Otero, and its name comes from the Roman camp of Aquis Querquennis, in Bande. In May 2001 they recorded their first demo at the studios of Radio Galega, in Santiago de Compostela.

Changed at the user's request: the English contact line is now "You can contact us in any of these ways:".

## Possible text mistakes
Not corrected; the user decides.
- All: the video is titled "Xan das Congostas", but the presentation says "Congostras".
- gl: "mitico", "antiguedade", "deixáron", "paticipación", "músical", "festivais i escenarios", "Interceltico", "editase", "compañia", "inclue", "seculo", "emitese", "asi", "ate" (até); "voltando a Praza"; the quotation mark missing after "(FIDO)".
- es: "músical", "localidades portugueses", "Tanger", "asi", "periodico", "se presento", "texto literario do escritor", "Galícia".
- en: reads like a machine translation throughout: "several components have contributed", "Sound without departing from its own tradition", "in paragraph: Folk / New Music", "be invited to the prestigious", "baggage sound".

## Implementation evidence
| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `qa.txt` | exit 0 |
| 2 | Suite × 3 | `e2e.txt` | see file |
| 3 | Words of the old pages against the build (`diff.py`) | `text-diff.txt` | only the listed differences, plus brackets, straight quotes and one doubled comma |
| 4 | Old email and social links | `contact.txt` | only on contact |
| 5 | External links | `links.txt` | 200 |
| 6 | Screenshots, next to the original | `*.png` | PASS |
| 7 | The user reviews mistakes and plays the five videos | — | NEEDS USER |

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `docs/tasks/evidence/T005/qa/qa.txt` | PASS |
| 2 | `make e2e` × 3: 261 passed each time, none skipped | `docs/tasks/evidence/T005/qa/e2e.txt` | PASS |
| 3 | Build without the text of gl, es or en: exit 2 each time | `docs/tasks/evidence/T005/qa/mutations.txt` | PASS |
| 4 | Text against `old/`, own script, quotes not normalised: no word lost | `docs/tasks/evidence/T005/qa/text.txt`, `quotes.txt` | FAIL (B2) |
| 5 | Old email absent; social links only on contact | `docs/tasks/evidence/T005/qa/contact.txt` | PASS |
| 6 | External links: 200 for the 10 | `docs/tasks/evidence/T005/qa/links.txt` | PASS |
| 7 | Videos: no request before play, one at a time, keyboard, focus, ctrl/shift/meta/middle click, back button, no JavaScript; also Firefox and WebKit (stubbed player) | `docs/tasks/evidence/T005/qa/behaviour.txt` | PASS |
| 8 | The tests detect faults: 5 of 6 | `docs/tasks/evidence/T005/qa/mutations.txt` | FAIL (B1) |
| 9 | 9 pages at 320, 360, 768 and 1280 px: no overflow, enlarged or distorted image | `docs/tasks/evidence/T005/qa/behaviour.txt` | PASS |
| 10 | Look, next to `old/` | `docs/tasks/evidence/T005/qa/shots/sheet-old.png`, `sheet-pages.png` | PASS |
| 11 | Images: same pixels as `old/`, no Exif, XMP or IPTC | `docs/tasks/evidence/T005/qa/images.txt` | PASS |
| 12 | Page changes from long, scrolled pages (stopped frames, Chromium) | `docs/tasks/evidence/T005/qa/shots/sheet-transitions.png` | PASS |
| 13 | Real playback of the five videos, and their proportions | — | NEEDS USER |
| 14 | Review of the list of possible mistakes | — | NEEDS USER |

### Blockers
- **B1**: `frontend/src/components/Videos.astro`, `if (event.ctrlKey || event.metaKey || event.shiftKey) return;` — new behaviour without a test. It works, but with that line removed the suite still gives 261 passed. Expected: a test in `e2e/tests/content.spec.js` that fails without it (ctrl-click opens a new tab and leaves no `iframe` in the page).
- **B2**: `frontend/src/content/about/en.md`, "More recently…" paragraph — the page shows two closing quotation marks the wrong way round: `“ Na Frente Unha Estrela “` and `“ House birthplace of national poet Galician Curros Enriquez “`. `old/` has straight quotes there; the automatic curly quotes misread them because of the spaces inside. Expected: matching pairs, for example by removing those inner spaces (a spacing fault, which Step 1 allows fixing).

### Observations
- An empty `es.md` builds with exit 0; only the end-to-end suite would catch it ("Pepe Quintas" not visible).
- Evidence row 3 does not list the changes of brackets, quotes and the doubled comma among the accepted differences; the implementation table does.
- `docs/tasks/evidence/T005/sheet.png` shows only the new pages, although row 6 says "next to the original"; `sheet-old.png` above has the comparison.
- Alt-click plays in place instead of the browser's own action.
- The "Vídeo" links inside the presentation's text are 22 px high: accepted, as links within a sentence.

### Fix after round 1
- B1: a new test, ctrl-click on a still; it fails without the check (`mutations.txt`). The suite has 262 tests.
- B2: the inner spaces of the two quotations are gone, so their closing marks are right.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

Since round 1, only `en.md` (four spaces) and `content.spec.js` (one new test) changed. The other checks of round 1 still stand and were not repeated.

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: without the modifier check, or without only `ctrlKey`, the new test fails | `docs/tasks/evidence/T005/qa/round2/mutations.txt` | PASS |
| 2 | B2: both quotations have matching marks; no other text changed | `docs/tasks/evidence/T005/qa/round2/quotes.txt`, `text.txt` | PASS |
| 3 | `make qa` | `docs/tasks/evidence/T005/qa/round2/qa.txt` | PASS |
| 4 | `make e2e` × 3: 262 passed each time, none skipped | `docs/tasks/evidence/T005/qa/round2/e2e.txt` | PASS |
| 5 | Real playback of the five videos, and their proportions | — | NEEDS USER |
| 6 | Review of the list of possible mistakes | — | NEEDS USER |

### Observations
- Those of round 1 remain, none of them blocking.
