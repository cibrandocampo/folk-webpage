# T008 — Discography

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T003

## Context
The richest section: four records with covers, track lists, notes, lyrics and audio clips. The players go on the music page (T011); this task prepares the files and data. Records: *Un soño cotián de bolboretas* (2013, 9 tracks), the Lorient festival compilation (2012, no track list), *Nas Beiras de Lethes* (2007, 10 tracks), *Vía Nova* (2003, 11 tracks).

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
The page holds the records, notes and lyrics in the three languages, and the audio is ready for the music page.

## Step 1 — Audio
Clean the metadata once, without re-encoding, with ffmpeg in a throwaway container (`-map 0:a -map_metadata -1 -fflags +bitexact -c:a copy`), into `frontend/public/audio/`, with neutral names (record year, track number, title). Sources in `old/files/`: 2013 tracks 2, 5, 6, 8, 9 (`*_corte.mp3`); 2007 tracks 1, 2, 5, 6, 7 as linked on the old page, plus 4 (`deiqui_a_ala_extracto.mp3`) and 9 (`rock_folk_extracto.mp3`), which it never linked; 2003 tracks 1, 3, 4, 10. 16 files. Copy no other audio.

## Step 2 — Data
`frontend/src/data/records.ts`: year, title, label, cover, tracks with optional audio, guest musicians. Labels: Zouma Records (2003, 2007), Keltia Musique (2012), Phonos (2013). Guests: 2013 Uxía, Pablo Díaz, Pedro Pascual, Pablo Condo, Ariel Ninas, María Moruja; 2007 David Gonzáles Outumuro, Sabela Dacal; 2003 Sabela Dacal, Pablo Dalama, Fernando Risco, Ivan Salgado.

## Step 3 — Page
One section per record, newest first, with an index at the top. Track notes and lyrics in native `<details>`, so the page is not endless; keep line breaks and verses. Texts per language as in T005; mark Galician texts with `lang="gl"` on the other versions, including the notes the old site left untranslated. Covers are 200×200: never larger. List possible mistakes in this file as in T005 (`[name]` for the band's name). The old `alt` of the 2012 cover names another record: do not copy it.

## Step 4 — Audio links
Tracks with audio link to their place on the music page (`#` + a stable id per track, defined in `records.ts`). No players here.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. Tests: 30 tracks and 16 links to the music page per language; no `<audio>` on the page.
4. The 16 files play and carry no tags.
5. The texts match the old ones.
6. Screenshots of the page at 360, 768 and 1280 px, compared with `old/`.
7. The user confirms the guest names (the spelling "Gonzáles" looks doubtful) and the list of possible mistakes.

## Evidence
Files under `docs/tasks/evidence/T008/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e` | `e2e.txt` | the new tests are listed and pass |
| 4 | `ffprobe` in a container on each file | `audio.txt` | same duration as the source (± 0.1 s); no tag except, at most, `encoder` |
| 5 | the script from T005, or an equivalent | `text-diff.txt` | only: spacing; labels and guests; the index and the links to the music page; the `h1` |
| 6 | Playwright in the e2e container | `*.png` | no overflow, overlap or enlarged photo; look faithful to the original |
| 7 | — | `this file` | NEEDS USER |

## Files
| File | Action |
|------|--------|
| `frontend/public/audio/`, `frontend/src/data/records.ts` | create |
| `frontend/src/content/`, page, components and covers in `frontend/src/assets/` | create / edit |
| `e2e/tests/` | edit |
