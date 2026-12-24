# T011 — Music: listening page

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T008

## Context
The old site played a song on entering. The user wants instead a section where visitors choose what to listen to. Data and files come from T008; the page stub from T001.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
A page where the 16 tracks can be played, and nothing sounds until the visitor asks.

## Step 1 — Page
Tracks grouped by record, newest first, with cover, title and a link to the record in the discography. Say which ones are excerpts; *A Través do Tempo* (2007, track 5) is complete. Each track has the stable id the discography links to.

## Step 2 — Players
Native `<audio controls preload="none">` labelled with the track title. A small script pauses the others when one starts. Without JavaScript every player still works. No automatic playback, and no automatic jump to the next track.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. Tests: 16 players per language; no audio request on load; playing starts only after a click; starting a second one pauses the first; every audio link of the discography reaches its track; no other page has `<audio>`.
4. Screenshots at 360, 768 and 1280 px, compared with the new discography page (the old site has no music page).

## Evidence
Files under `docs/tasks/evidence/T011/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e` | `e2e.txt` | the new tests are listed and pass |
| 4 | Playwright in the e2e container | `*.png` | same look; no overflow or overlap |

## Files
| File | Action |
|------|--------|
| music page and player component | create |
| `e2e/tests/` | edit |
