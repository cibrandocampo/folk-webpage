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

## Implementation evidence
| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `qa.txt` | exit 0 |
| 2 | Suite × 3 | `e2e.txt` | see file |
| 3 | Nothing asked of Spotify before; one frame; choices; addresses with `#`; no JavaScript | `e2e.txt`, `mutations.txt` | PASS |
| 4 | The real player in the four choices | `spotify.txt` | tracks listed and sound downloaded in the four |
| 5 | Screenshots before and after | `*.png` | PASS |

### Decisions
- The button says "Open the player": Spotify's own play button has to be pressed afterwards. Avoiding it needs Spotify's script on the page.
- `menu.spec.js` looked for no button at all on wide screens; now, for no menu button.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `docs/tasks/evidence/T011/qa/qa.txt` | PASS |
| 2 | `make e2e` × 3: 299 passed each time, none skipped | `docs/tasks/evidence/T011/qa/e2e.txt` | PASS |
| 3 | The real player in the four choices: no request before opening; 6, 9, 10 and 11 tracks listed; pressing play turns the button to pause and downloads audio | `docs/tasks/evidence/T011/qa/real.txt`, `shots/real-*.png` | PASS |
| 4 | Addresses with `#`, keyboard, focus, one player, choice in view, no steps added to the history, in Chromium, Firefox and WebKit at 360 px | `docs/tasks/evidence/T011/qa/probe.txt` | PASS |
| 5 | 8 widths from 320 to 1920 px: no overflow, covers 200 px at most, targets of 44 px | `docs/tasks/evidence/T011/qa/probe.txt` | PASS |
| 6 | Look at 360, 768 and 1280 px | `docs/tasks/evidence/T011/qa/shots/` | PASS |
| 7 | The change in `menu.spec.js`: it still looks for the menu button by its name | `git diff` | PASS |
| 8 | The tests detect faults: 4 of 8 | `docs/tasks/evidence/T011/qa/mutations.txt` | FAIL (B1) |

### Blockers
- **B1**: `e2e/tests/music.spec.js` — four behaviours of `frontend/src/components/Music.astro` work but have no test; removing each one leaves the suite at 299 passed:
  - the `hashchange` listener (the address changes while on the page);
  - the ctrl, cmd or shift check (opens Spotify in another tab instead of choosing);
  - `scrollIntoView` (on a phone, choosing brings the player into view);
  - `if (changed)` (choosing the current record again does not restart it).

  Expected: a test that fails without each, or the behaviour removed if it is not needed.

### Observations
- `docs/tasks/evidence/T011/spotify.txt` ends in a timeout on the best tracks, so it shows three choices, not four as the table says. `qa/real.txt` has the four.
- For the user: Spotify shows the playlist with their own name as its author and the band's name without its accent. Both are changed in Spotify, not here.

### Fix after round 1
- B1: the `hashchange` listener is gone, since no link of the site needs it; the other three behaviours have a test each.
- `spotify.txt`: the playlist did not load once within 30 s; repeated four times, it always did.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

Only what changed since round 1 was checked again.

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: the suite fails without the modifier check, without `scrollIntoView` and when the current choice restarts | `docs/tasks/evidence/T011/qa/round2/mutations.txt` | PASS |
| 2 | B1: the `hashchange` listener is gone; arriving with `#2013`, `#2007` or `#2003` still chooses the record | `docs/tasks/evidence/T011/qa/round2/e2e.txt` | PASS |
| 3 | `make qa` | `docs/tasks/evidence/T011/qa/round2/qa.txt` | PASS |
| 4 | `make e2e` × 3: 303 passed each time, none skipped (shared with T008) | `docs/tasks/evidence/T011/qa/round2/e2e.txt` | PASS |
