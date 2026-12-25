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

## Text corrections
On 2026-12-24 the user asked to correct the mistakes in Galician and Spanish and to rewrite the English on the whole site, so nothing is left listed as a possible mistake. "Congostras" is right (the character is documented: https://galiciaencantada.com/lenda.asp?cat=9&id=136). Surnames stay as they are ("Gonzáles").
- Lyrics: only accents and clear misprints. Dialect and spoken forms stay ("eiquí", "soio", "pra", "i eu").
- English: presentation, record texts, menu names ("About us", "Live", "Videos"), instruments and labels.
- Before the corrections, every line of the three old pages was in the new ones (`text-diff.txt`).

## Implementation evidence
| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `qa.txt` | exit 0 |
| 2 | Suite × 3 | `e2e.txt` | see file |
| 3 | Tracks, texts, labels and links per language | `e2e.txt`, `mutations.txt` | PASS |
| 4 | Lines of the old pages against the build | `text-diff.txt` | nothing missing; then corrected |
| 5 | Screenshots | `*.png` | PASS |
| 6 | The user on names and mistakes | above | answered |

### Decisions
- Lyrics go with the record they belong to, not all at the end.
- The covers float beside the tracks, at 200 px at most.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `docs/tasks/evidence/T008/qa/qa.txt` | PASS |
| 2 | `make e2e` × 3: 299 passed each time, none skipped | `docs/tasks/evidence/T008/qa/e2e.txt` | PASS |
| 3 | Track lists, notes, lyrics and record texts against `old/`, word by word, in the three languages: no line, name, date or track lost; the English keeps the facts | `docs/tasks/evidence/T008/qa/words.txt` | PASS |
| 4 | Presentation, videos and contact after the corrections: same links, pictures and facts | `docs/tasks/evidence/T008/qa/about-videos-contact.txt`, `git diff` | PASS |
| 5 | Lyrics changed only in accents and clear misprints | `docs/tasks/evidence/T008/qa/words.txt` | FAIL (B1) |
| 6 | No mistakes left in the three languages | read in full | FAIL (B2) |
| 7 | Covers: same pixels as `old/`, 200 px at most, no metadata | `docs/tasks/evidence/T008/qa/covers.txt`, `probe.txt` | PASS |
| 8 | All 24 pages at 8 widths from 320 to 1920 px, everything unfolded: no overflow, one `h1` | `docs/tasks/evidence/T008/qa/probe.txt` | PASS |
| 9 | Index and unfolding by mouse and keyboard, in Chromium, Firefox and WebKit | `docs/tasks/evidence/T008/qa/probe.txt` | PASS |
| 10 | No own audio in the build; Spotify named only on contact, discography and music | build searched with `grep` | PASS |
| 11 | Look, next to `old/` | `docs/tasks/evidence/T008/qa/shots/sheet.png`, `disc-1280.png` | PASS |
| 12 | The tests detect faults: 1 of 4 | `docs/tasks/evidence/T008/qa/mutations.txt` | FAIL (B3) |

### Blockers
- **B1**: `frontend/src/data/words.ts`, "A Través do Tempo" — "ate eiqui" and "ate outro confin" became "ata eiquí" and "ata outro confín". That is another word, not an accent: the accent alone gives "até", also correct in Galician. Expected by the rule above: "até eiquí", "até outro confín", unless the user prefers "ata".
- **B2**: mistakes left, which the user asked to correct:
  - gl, `content/about/gl.md`: "Mais recentemente" → "Máis recentemente"; "inesquencible" → "inesquecible".
  - gl, `data/words.ts`, note 8: "Un dos mais afamados" → "máis" (the same word was corrected in "Valse da Roseira").
  - es, `content/about/es.md`: "Es en este entorno natural, donde se forma" → without the comma.
  - en, `content/about/en.md`: "One of those early Celtic peoples were the Querquerni" → "was".
- **B3**: `e2e/tests/content.spec.js` — two requirements of Step 2 have no test. Covers wider than 200 px, and verses run together without their line breaks, both leave the suite at 299 passed. Expected: a check that fails with each.

### Observations
- Two lines removed from the lyrics are not detected either; the lyrics are complete today (row 3).

### Fix after round 1
- B1: "até", as sung. B2: corrected. B3: tests for the width of the covers and for the number of lines of each lyric.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

Only what changed since round 1 was checked again.

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: "até" in the lyrics; against `old/` they now change only in accents and clear misprints | `docs/tasks/evidence/T008/qa/round2/words.txt` | PASS |
| 2 | B2: the five mistakes corrected, and no other text changed | `git diff`, `docs/tasks/evidence/T008/qa/round2/words.txt` | PASS |
| 3 | B3: the suite fails with covers enlarged, with verses run together and with one line of lyrics lost | `docs/tasks/evidence/T008/qa/round2/mutations.txt` | PASS |
| 4 | `make qa` | `docs/tasks/evidence/T008/qa/round2/qa.txt` | PASS |
| 5 | `make e2e` × 3: 303 passed each time, none skipped | `docs/tasks/evidence/T008/qa/round2/e2e.txt` | PASS |
