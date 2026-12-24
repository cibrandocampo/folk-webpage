---
name: ci
description: GitHub Actions of this site — what ci.yml and Dependabot do, and the rules for changing them. Use when touching .github/ or diagnosing a red CI run.
---

# CI

CI runs the same `make` targets as a laptop, in Docker: no `setup-node`.

- `ci.yml` — every PR to main and push to main. `frontend`: `make qa` (lint, types, build), and uploads the
  build. `e2e`: `make e2e-run` on that same build; a failure leaves the `playwright-report` artifact.
- `dependabot.yml` — weekly PRs. ESLint, `eslint-plugin-astro` and TypeScript majors are held; the file says why.
- Publishing to GitHub Pages is part of the site plan and is not set up yet.

## Changing workflows

- Validate: `docker run --rm -v "$PWD:/repo" -w /repo rhysd/actionlint:latest`.
- Pin actions to their current major. Give each job the least permissions it needs.
- A red run: `gh run view <id> --log-failed`.
