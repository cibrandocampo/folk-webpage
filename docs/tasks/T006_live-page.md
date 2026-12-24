# T006 — Live: members and photos

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T003

## Context
The old section is a carousel of twelve 150×150 pictures: six members with their instruments and six live photos with a name. Its `alt` texts are the theme's placeholders.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
The page shows the last line-up, the live photos and the past members in the three languages.

## Step 1 — Data
`frontend/src/data/members.ts`: names, picture and instruments, with the instrument names in each language as in the old pages. The six live photos keep their captions. List possible mistakes under `## Possible text mistakes` in this file, without correcting them; the English page already has one, "Drumps".

## Step 2 — Page
A responsive grid instead of the carousel, pictures at 150 px at most, real `alt` texts.

## Step 3 — Past members
A short list without pictures, after the last line-up: Pepe Quintas (electric bass, voice), Pepa Rodríguez (clarinet, percussion, voice), Lucía Rodríguez (flute, voice), Carlos Campos (violin), Felipe Rodicio (violin). Translate the instruments.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. Six members, six photos and five past members in each language; no placeholder `alt`.
4. Screenshots of the page at 360, 768 and 1280 px, compared with `old/`.
5. The user confirms the names and instruments of the past members, and the list of possible mistakes.

## Evidence
Files under `docs/tasks/evidence/T006/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e`; `grep -riE 'john\|johanee' frontend/dist` | `live.txt` | tests pass; grep finds nothing |
| 4 | Playwright in the e2e container | `*.png` | no overflow, overlap or enlarged photo; look faithful to the original |
| 5 | — | `this file` | NEEDS USER |

## Files
| File | Action |
|------|--------|
| `frontend/src/data/members.ts` | create |
| page, components and `frontend/src/assets/` | create / edit |
| `e2e/tests/` | edit |
