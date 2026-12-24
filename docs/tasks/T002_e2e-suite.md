# T002 — End-to-end suite

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T001

## Context
Every later task must bring its tests. Playwright's browsers do not run on the Alpine dev image.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
`make e2e` tests the production build in Docker, locally and in CI.

## Step 1 — Environment
`e2e/` with its own `package.json` and lockfile (`@playwright/test` 1.66.0, `@axe-core/playwright`), a `Dockerfile` on `mcr.microsoft.com/playwright:v1.66.0-noble` (same version as the package) and a `docker-compose.yml` with two services: the site (`astro preview` of the existing `frontend/dist`, with a health check) and Playwright, which shares the site's network (`network_mode: "service:site"`) and uses `http://localhost:4321`: by any other host name `astro preview` answers 403. Reports in `e2e/artifacts/`, written as the host user. Extend `.dockerignore` as needed.

## Step 2 — Targets and CI
`make e2e` builds first, always tears the stack down and keeps the exit code. Prettier also checks `e2e/`. In `ci.yml`, `frontend` uploads `frontend/dist` as an artifact and a new `e2e` job downloads and tests that same build (T010 will publish it), uploading the report on failure. Dependabot entries for npm and Docker in `/e2e`.

## Step 3 — Tests
Read the page list from the built sitemap, taking only the paths: its URLs carry the real domain, which is the old live server. For every page: status 200, one `h1`, correct `lang`, no request to another origin, no console error, no horizontal scroll at 320, 768 and 1280 px, no axe violation (WCAG 2.2 AA tags). The language switch leads to the same section. The menu works with the keyboard and with JavaScript off. `/uk/` ends in `/en/`. An unknown address ending in `/` shows our 404 page with status 404 (without the slash, `astro preview` answers with its own).

## Step 4 — Skills
Update `dev-workflow`, `ci` and `test-discipline` with the new target and job.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. The suite detects a fault: break one `hreflang` or `lang` temporarily.
4. The workflows are valid.

## Evidence
Files under `docs/tasks/evidence/T002/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e` with the fault, then revert | `fault.txt` | fails on that check; `git diff` shows it reverted |
| 4 | `docker run --rm -v "$PWD:/repo" -w /repo rhysd/actionlint:latest` | `actionlint.txt` | exit 0 |

## Files
| File | Action |
|------|--------|
| `e2e/` | create |
| `Makefile`, `.dockerignore`, `.github/workflows/ci.yml`, `.github/dependabot.yml` | edit |
| `.claude/skills/{dev-workflow,ci,test-discipline}/SKILL.md` | edit |
