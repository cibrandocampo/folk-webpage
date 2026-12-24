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
