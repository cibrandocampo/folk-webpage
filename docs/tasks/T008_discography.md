# T008 — Discography

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T003

## Context
The richest section: four records with covers, track lists, notes and lyrics. The player goes on the music page (T011). The audio files of the old site are not used. Records: *Un soño cotián de bolboretas* (2013, 9 tracks), the Lorient festival compilation (2012, no track list), *Nas Beiras de Lethes* (2007, 10 tracks), *Vía Nova* (2003, 11 tracks).

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
The page holds the records, notes and lyrics in the three languages, and lead to the music page.

## Step 1 — Data
`frontend/src/data/records.ts`: year, title, label, cover, tracks, Spotify album id, guest musicians. Labels: Zouma Records (2003, 2007), Keltia Musique (2012), Phonos (2013). Guests: 2013 Uxía, Pablo Díaz, Pedro Pascual, Pablo Condo, Ariel Ninas, María Moruja; 2007 David Gonzáles Outumuro, Sabela Dacal; 2003 Sabela Dacal, Pablo Dalama, Fernando Risco, Ivan Salgado.

## Step 2 — Page
One section per record, newest first, with an index at the top. Track notes and lyrics in native `<details>`, so the page is not endless; keep line breaks and verses. Texts per language as in T005; mark Galician texts with `lang="gl"` on the other versions, including the notes the old site left untranslated. Covers are 200×200: never larger. List possible mistakes in this file as in T005 (`[name]` for the band's name). The old `alt` of the 2012 cover names another record: do not copy it.

## Step 3 — Listening
The user wants it easy to see that the whole discography is on Spotify. Say so at the top of the page, and give each of the three records a clear "Listen" button to the music page with that record chosen (`#2013`, `#2007`, `#2003`). The 2012 compilation gets none. Album ids for `records.ts` (`https://open.spotify.com/album/<id>`):

| Record | Id | Tracks there |
|--------|----|--------------|
| 2013 | `2OUY6GiscuWRKjP39CsBMI` | 9 |
| 2007 | `4vcWQCjNBRc4Ef2nU29KC4` | 10 |
| 2003 | `4al2vADEN7ZBBW6fFZP8tY` | 11 |

Spotify misspells some 2013 titles ("Cotíán", "Fíestra"): keep the site's own spelling.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. Tests: 30 tracks and three links to the music page per language; no `<audio>` and no request to Spotify.
4. The texts match the old ones.
5. Screenshots of the page at 360, 768 and 1280 px, compared with `old/`.
6. The user confirms the guest names (the spelling "Gonzáles" looks doubtful) and the list of possible mistakes.

## Evidence
Files under `docs/tasks/evidence/T008/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e` | `e2e.txt` | the new tests are listed and pass |
| 4 | the script from T005, or an equivalent | `text-diff.txt` | only: spacing; labels and guests; the index; the Spotify line and the links to the music page; the `h1` |
| 5 | Playwright in the e2e container | `*.png` | no overflow, overlap or enlarged photo; look faithful to the original |
| 6 | — | `this file` | NEEDS USER |

## Files
| File | Action |
|------|--------|
| `frontend/src/data/records.ts` | create |
| `frontend/src/content/`, page, components and covers in `frontend/src/assets/` | create / edit |
| `e2e/tests/` | edit |
