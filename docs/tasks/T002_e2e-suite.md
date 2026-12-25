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

## Execution evidence
**Date**: 2026-12-24
**Files**: `e2e/` — suite, runner image and compose file · `Makefile`, `.dockerignore`,
`dev/docker-compose.yml` — targets, build context, Prettier over `e2e/` · `.github/` — build artifact, `e2e`
job, Dependabot · `frontend/src/styles/base.css` — larger menu targets · `CLAUDE.md` and three skills

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | Lint, types and build | `qa.txt` | PASS |
| 2 | Suite three times in a row: 159 tests each | `e2e.txt` | PASS |
| 3 | Fault detected: `lang="gl"` forced on every page, then reverted | `fault.txt` | PASS (suite exits non-zero) |
| 3b | Fault detected: menu without `aria-current` (B1 of the first QA round), then reverted | `fault-menu.txt` | PASS (suite exits non-zero) |
| 4 | Workflows valid | `actionlint.txt` | PASS |

### Decisions
- `make e2e` builds and tests; `make e2e-run` tests the existing build. CI uses the second one on the artifact
  of the `frontend` job.
- Axe found menu links smaller than 24 px on the unstyled pages (WCAG 2.2 target size): an app fault, fixed in
  `base.css`, which T003 rewrites.
- The `frontend` job already passes on GitHub; the `e2e` job runs there with this task's push.
- The pre-commit hook also covers `e2e/`.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | Lint, types and build (`make qa`, exit 0) | `docs/tasks/evidence/T002/qa/qa.txt` | PASS |
| 2 | `make e2e` three times: 156 passed each, none skipped, exit 0; stack removed, report owned by the host user | `docs/tasks/evidence/T002/qa/e2e.txt` | PASS |
| 3 | Clean checkout of the change (a copy without `node_modules` or build): 156 passed | `docs/tasks/evidence/T002/qa/mutations.txt` | PASS |
| 4 | Faults that must turn the suite red: 7 of 8 detected, all with a non-zero exit | `docs/tasks/evidence/T002/qa/mutations.txt` | FAIL |
| 5 | Workflows valid (`actionlint`, exit 0); actions on their current major | `docs/tasks/evidence/T002/qa/actionlint.txt`, `action-versions.txt` | PASS |
| 6 | CI jobs and Dependabot running on GitHub | no remote yet | NEEDS USER |

### Blockers
- **B1**: `e2e/tests/navigation.spec.js:26-30` — expected: "the menu … marks the current one" fails when the
  menu does not mark the current section. Found: with `aria-current` removed from the main menu in
  `Page.astro`, the suite still gives 156 passed, exit 0. `nav a[aria-current="page"][href="…"]` also
  matches the language switch, whose current link has the same address, so the assertion cannot fail; `.first()`
  hides the double match. Look for the mark inside the main menu, assert that it is the only one there, and split
  the test (its name needs an "and"). Show it failing with that fault.

### Observations
- `scripts/pre-commit` only runs when `frontend/` is staged, but `make lint` now covers `e2e/` too: a badly
  formatted test is only caught in CI.
- Teardown was checked after success and after failure, not after an interruption.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: without `aria-current` in the main menu, or with every link marked, "marks only the current section" fails in the three languages (exit 2) | `docs/tasks/evidence/T002/qa/round2/mutations.txt` | PASS |
| 2 | Lint, types and build (`make qa`, exit 0) | `docs/tasks/evidence/T002/qa/round2/qa.txt` | PASS |
| 3 | `make e2e` three times: 159 passed each, none skipped, exit 0 | `docs/tasks/evidence/T002/qa/round2/e2e.txt` | PASS |
| 4 | Workflows valid (`actionlint`, exit 0) | `docs/tasks/evidence/T002/qa/round2/actionlint.txt` | PASS |

The other faults of round 1 were not repeated, except the missing menu entry: their tests have not changed.

### Observations
- The new `e2e` CI job has not run on GitHub yet: check that it is green after this task's push.
