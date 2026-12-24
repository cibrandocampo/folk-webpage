# T011 — Music: listening page

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T008

## Context
The old site played a song on entering. The user wants instead a section where visitors choose what to listen to, with Spotify's player and no audio files of our own. One player, not one per record. Data comes from T008; the page stub from T001.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
A page with one Spotify player that starts with the best tracks and can switch to any of the three records.

## Step 1 — Player
A panel in the site's style with a play button. Pressing it replaces the panel with Spotify's `<iframe>` (`https://open.spotify.com/embed/playlist/<id>`, or `/album/<id>`), with a `title`, `allow="autoplay; encrypted-media; clipboard-write; fullscreen; picture-in-picture"` and a fixed height, so that nothing jumps. Nothing is requested from Spotify before that. The best tracks are the user's playlist, `3dpqAueMAV6EOjHWRlagFe` (public, checked on 2026-12-24, six tracks from the three records). The user may change it, so neither the page nor the tests state its tracks or how many there are.

## Step 2 — Choices
Below, the best tracks and the covers of the three records: choosing one switches the same player, and marks the choice. `#2013`, `#2007` and `#2003` in the address choose that record, without loading the player. Covers are 200×200: never larger.

## Step 3 — Words
Say that the whole discography is on Spotify, that the player and its cookies load on pressing play, and that without a Spotify session only 30 seconds of each track sound. Always show a link to open the current choice in Spotify. Without JavaScript every choice is a plain link to Spotify.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. Tests, with Spotify's responses replaced by a stub: no request to Spotify before pressing play; one `<iframe>` at most; each choice loads its own address; the addresses with `#` choose their record; the links work without JavaScript; no `<audio>` anywhere.
4. The real player loads and plays in the four choices.
5. Screenshots at 360, 768 and 1280 px, before and after pressing play.

## Evidence
Files under `docs/tasks/evidence/T011/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e` | `e2e.txt` | the new tests are listed and pass |
| 4 | Playwright in a container, against Spotify | `spotify.txt` | tracks listed and a preview playing in the four |
| 5 | Playwright in the e2e container | `*.png` | same look; no overflow, overlap or jump |

## Files
| File | Action |
|------|--------|
| music page and player component | create |
| `e2e/tests/` | edit |
