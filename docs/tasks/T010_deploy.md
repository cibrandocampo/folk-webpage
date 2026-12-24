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
