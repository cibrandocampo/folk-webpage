# T009 — Structured data, sharing image and whole-site review

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T004, T005, T006, T007, T011

## Context
Search engines must tie the band's name to its domain, and links shared in messages should show a picture.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
The site is ready to publish.

## Step 1 — Structured data
One `MusicGroup` JSON-LD on the home pages: name, URL, logo, founding year 1999, founding place, genre, and `sameAs` with Instagram, Spotify and Wikipedia only (Facebook appears only as a link on contact). The four records as `MusicAlbum` on the discography.

## Step 2 — Sharing image
A 1200×630 image with the lake and the logo, made from the site's own assets, and its Open Graph and Twitter tags. Final titles and descriptions for the 24 pages, unique in each language.

## Step 3 — Review
Look at the 24 pages at 360, 768 and 1280 px and critique them against the original (`frontend-design` skill). Run Lighthouse on the home, gallery and discography, against the production preview on `localhost`, sharing the site's network (any other host name lowers the score for lack of HTTPS). Fix what appears.

## Step 4 — Unused files
Remove assets, styles and labels nothing uses. Nothing from the theme may be in the repository.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. The JSON-LD is valid JSON with the expected fields; titles and descriptions are unique per page.
4. Lighthouse, mobile, on three pages.
5. No tracked image carries camera, serial number, date or location data.
6. No file in the repository is identical to a theme script, style or font.
7. Screenshots of all pages at 360, 768 and 1280 px, compared with `old/`.
8. The user reviews the site on a computer and a phone in the local network.

## Evidence
Files under `docs/tasks/evidence/T009/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e` | `e2e.txt` | the new tests are listed and pass |
| 4 | Lighthouse in a container | `lighthouse-*.json` | accessibility, best practices and SEO ≥ 95; performance ≥ 90 |
| 5 | `exiftool` in a container over `git ls-files` | `metadata.txt` | none found |
| 6 | compare checksums of `git ls-files` and `old/{scripts,styles,fonts}` | `theme.txt` | no match |
| 7 | Playwright in the e2e container | `*.png` | no overflow, overlap or enlarged photo; look faithful to the original |
| 8 | `make dev-up` | `this file` | NEEDS USER |

## Files
| File | Action |
|------|--------|
| layout, pages, `frontend/src/assets/` | edit |
| `e2e/tests/` | edit |

## Implementation evidence
| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `qa.txt` | exit 0 |
| 2 | Suite × 3 | `e2e.txt` | see file |
| 3 | JSON-LD, titles, descriptions, sharing tags | `e2e.txt` | PASS |
| 4 | Lighthouse, mobile (performance, accessibility, best practices, SEO) | `lighthouse-*.json` | home 100/100/96/100; gallery 99/100/100/100; discography 100/100/100/100 |
| 5 | Metadata of the 50 images | `metadata.txt` | none |
| 6 | Files of the repository against the theme's 52 | `theme.txt` | no match |
| 7 | 24 pages at three widths | `*.png` | no overflow, no enlarged picture |
| 8 | The user on a computer and a phone | — | NEEDS USER (seen from another network, through a private VPN) |

### Decisions
- The sharing picture is a file in `public/`, the same in the three languages: the lake, the panel with the logo and three squares, made once from the site's own assets.
- The 2012 compilation names the band as contributor, not as its author.
- The 96 of the home page comes from the logo: only a small copy exists.
- Nothing unused was found: every asset and label is referred to.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `docs/tasks/evidence/T009/qa/qa.txt` | PASS |
| 2 | `make e2e` × 3: 332 passed each time, none skipped | `docs/tasks/evidence/T009/qa/e2e.txt` | PASS |
| 3 | JSON-LD: valid; year, place, links, records, labels, tracks and Spotify albums as on the site and `old/`; no Facebook | `docs/tasks/evidence/T009/qa/pages.txt` | PASS |
| 4 | Titles, descriptions, `og:url` equal to the canonical address and sharing picture on the 24 pages | `docs/tasks/evidence/T009/qa/pages.txt` | PASS |
| 5 | Sharing picture: 1200×630, seen, legible | `frontend/public/share.jpg` | PASS |
| 6 | Lighthouse 13.9.1, mobile (performance, accessibility, best practices, SEO): home 100/100/96/100; gallery, discography, music and videos 100 in all | `docs/tasks/evidence/T009/qa/lighthouse.txt` | PASS |
| 7 | Metadata of the 50 images of the repository and the 72 published: none about camera, date, author or place | `docs/tasks/evidence/T009/qa/metadata.txt` | PASS |
| 8 | 368 files against the 52 of the theme; `old/` not tracked | `docs/tasks/evidence/T009/qa/theme.txt` | PASS |
| 9 | The 24 pages at 360, 768 and 1280 px: no overflow or enlarged picture; seen at 360 and 1280 px | `docs/tasks/evidence/T009/qa/pages.txt`, `shots/sheet-1280.png`, `sheet-360.png` | PASS |
| 10 | The tests detect faults: 7 of 8 | `docs/tasks/evidence/T009/qa/mutations.txt` | FAIL (B1) |
| 11 | The user on a computer and a phone | — | NEEDS USER |

### Blockers
- **B1**: `e2e/tests/seo.spec.js`, "the discography describes its four records" — it checks only type, year and number of tracks. The decision that the 2012 compilation names the band as contributor and not as its author has no test: with `byArtist` on the four records the suite still gives 332 passed. Expected: a check of `byArtist` and `contributor` (and, at little cost, of the names) that fails with that fault.

### Observations
- The description of the gallery says concerts "in Galicia, Lorient and Morocco"; the first five photos are from a festival in Asturias.

### Fix after round 1
- B1: the test compares names, `byArtist` and `contributor` (`mutations.txt`). The gallery's description names Asturias too.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

Only what changed since round 1 was checked again.

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: the suite fails when the compilation is attributed to the band, when its own records lose their author and when the names are wrong | `docs/tasks/evidence/T009/qa/round2/mutations.txt` | PASS |
| 2 | The gallery's description names Asturias in the three languages; no other text changed | `git diff` | PASS |
| 3 | `make qa` | `docs/tasks/evidence/T009/qa/round2/qa.txt` | PASS |
| 4 | `make e2e` × 3: 332 passed each time, none skipped (shared with T010) | `docs/tasks/evidence/T009/qa/round2/e2e.txt` | PASS |
| 5 | The user on a computer and a phone | — | NEEDS USER |
