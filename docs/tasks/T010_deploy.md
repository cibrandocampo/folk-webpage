# T010 — Deploy job and publishing guide

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T009

## Context
Publishing means creating a public repository and changing the DNS. Both belong to the user or need their approval at that moment. This task prepares them and does neither.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
Merging to `main` will publish the site, and the user has a guide for the rest.

## Step 1 — Workflow
A `deploy` job in `ci.yml`, only on pushes to `main`, that needs `frontend` and `e2e`, with GitHub's official Pages actions, `pages: write` and `id-token: write` for that job only, the `github-pages` environment and no cancelled deploys. It publishes the `frontend/dist` artifact that the `e2e` job tested, not a new build.

## Step 2 — Guide
`docs/publishing.md`: the eight steps of the plan's Publishing section with the exact records (take GitHub's addresses from its documentation at that moment), who does each one, how to check it (`dig`, `curl`) and the rollback. Refer to the domain as "the domain": the band's name stays out of `docs/`.

## Step 3 — Documents
README (link to the guide), `ci` skill and `MEMORY.md`; plan marked as implemented, with its deviations.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. The workflow is valid.
4. The band's name is only under `frontend/`.
5. Repository, Pages settings, domain verification and DNS.

## Evidence
Files under `docs/tasks/evidence/T010/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `docker run --rm -v "$PWD:/repo" -w /repo rhysd/actionlint:latest` | `actionlint.txt` | exit 0 |
| 4 | `git grep -liE` with the name, accented and not | `name.txt` | no other file |
| 5 | `docs/publishing.md` | `—` | NEEDS USER: after approving publication |

## Files
| File | Action |
|------|--------|
| `.github/workflows/ci.yml`, `docs/publishing.md` | edit / create |
| `README.md`, `MEMORY.md`, `.claude/skills/ci/SKILL.md`, plan | edit |

## Implementation evidence
| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `qa.txt` | exit 0 |
| 2 | Suite × 3 | `e2e.txt` | see file |
| 3 | actionlint | `actionlint.txt` | exit 0 |
| 4 | The band's name outside `frontend/` | `name.txt` | none |
| 5 | Pages, domain and DNS | — | NEEDS USER |

### Decisions
- No `configure-pages` step: the build already knows its domain.
- The guide checks the domain with commands that take it from a variable, so it is not written in `docs/`.
- The job cannot be tried before merging; it was only validated with actionlint.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `docs/tasks/evidence/T010/qa/qa.txt` | PASS |
| 2 | `make e2e` × 3: 332 passed each time, none skipped | `docs/tasks/evidence/T010/qa/e2e.txt` | PASS |
| 3 | actionlint: exit 0; the three Pages and artifact actions exist in those versions | `docs/tasks/evidence/T010/qa/actionlint.txt` | PASS |
| 4 | The job publishes the `site` artifact that `e2e` downloads, without building; only on pushes to `main`, after both jobs; pushes are not cancelled | `.github/workflows/ci.yml` | PASS |
| 5 | Permissions: `pages` and `id-token` only in `deploy`; the others keep `contents: read` | `docs/tasks/evidence/T010/qa/permissions.txt` | PASS |
| 6 | The four `A`, the four `AAAA`, the `CNAME`, the verification record and the order (verify, set the domain, then the DNS) as in GitHub's documentation today | read on docs.github.com | PASS |
| 7 | The "Before" column against the public DNS today: two `A`, `A` on `www`, no `AAAA`; `MX` and SPF present, no `CAA` that would block the certificate | `docs/tasks/evidence/T010/qa/dns-now.txt` | PASS |
| 8 | Way back | `docs/publishing.md` | FAIL (B1) |
| 9 | The band's name: in no file outside `frontend/`, commit message or the PR | `docs/tasks/evidence/T010/qa/name.txt` | PASS |
| 10 | A real deploy, Pages settings, domain verification and DNS | — | NEEDS USER |

### Blockers
- **B1**: `docs/publishing.md`, "Going back", to the old site — it only says to put the old records back. The domain has no `AAAA` today, so nobody would think of deleting GitHub's four: visitors with IPv6 would go on reaching GitHub. The `CNAME` of `www` must also go before its `A` can return, and the dynamic DNS of step 5 must be switched on again. Expected: those three steps written there.

### Observations
- The guide does not say that DNS changes can take up to 24 hours to spread (GitHub's documentation does), neither going nor coming back.
- The `site` artifact is kept for one day: running only the `Publish` job again later than that fails, and the whole workflow has to run.
- Step 3 names `MEMORY.md`, which this task did not change; nothing seems to be missing in it.

### Fix after round 1
- B1: going back now covers `AAAA`, the `CNAME` of `www` and the dynamic DNS. Also added: the 24 hours of the DNS, and re-running the whole workflow. `MEMORY.md` needed no change.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

Only what changed since round 1 was checked again; the workflow is the same.

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: going back now deletes GitHub's `A` and `AAAA`, deletes the `CNAME` of `www`, creates the old `A` records and switches the dynamic DNS on, in a valid order | `docs/publishing.md` | PASS |
| 2 | The 24 hours of the DNS and re-running the whole workflow are explained | `docs/publishing.md` | PASS |
| 3 | The band's name: in no file outside `frontend/` | `docs/tasks/evidence/T010/qa/round2/name.txt` | PASS |
| 4 | `make qa` | `docs/tasks/evidence/T010/qa/round2/qa.txt` | PASS |
| 5 | `make e2e` × 3: 332 passed each time, none skipped (shared with T009) | `docs/tasks/evidence/T010/qa/round2/e2e.txt` | PASS |
| 6 | A real deploy, Pages settings, domain verification and DNS | — | NEEDS USER |
