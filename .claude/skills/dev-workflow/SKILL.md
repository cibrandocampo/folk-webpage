---
name: dev-workflow
description: Development commands of this site — make targets, the dev server, dependencies. Everything runs inside Docker, never on the host.
---

# Dev workflow

| Target | Does |
|---|---|
| `make dev-up` / `dev-down` / `dev-logs` | dev server at http://localhost:14321 |
| `make lint` | ESLint and Prettier check |
| `make check` | types (`astro check`) |
| `make build` | production build into `frontend/dist` |
| `make qa` | the three above |
| `make e2e` | builds and runs the Playwright suite; report in `e2e/artifacts/report` |
| `make e2e-run` | the suite on the existing `frontend/dist` |
| `make format` | Prettier write |
| `make build-dev` | rebuild the dev image and its dependencies volume |
| `make hooks` | git pre-commit hook |

## Dependencies

`node_modules` lives in a Docker volume filled from the image, so after changing them:

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD/frontend:/app" -w /app node:26-alpine \
  npm install --package-lock-only <pkg>
make build-dev
```

`e2e/` has its own lockfile, updated the same way with `$PWD/e2e` (no `make build-dev`). `@playwright/test`
and the image in `e2e/Dockerfile` must be the same version.

## Host-allowed tools

`docker`, `git`, `gh`, `make`, `curl`. Everything else runs in a container.
