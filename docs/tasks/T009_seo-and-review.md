# T009 — Structured data, sharing image and whole-site review

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T004, T005, T006, T007, T011

## Context
Search engines must tie the band's name to its domain, and links shared in messages should show a picture.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
The site is ready to publish.

## Step 1 — Structured data
One `MusicGroup` JSON-LD on the home pages: name, URL, logo, founding year 1999, founding place, genre, and `sameAs` with Instagram and Wikipedia only (Facebook appears only as a link on contact). The four records as `MusicAlbum` on the discography.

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
5. No tracked image or audio file carries camera, serial number, date or location data.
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
