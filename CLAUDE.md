# CLAUDE.md

Static website of a Galician folk band that is no longer active: an archive of its history, music,
photos and videos in Galician, Spanish and English. Astro, published on GitHub Pages under the band's
own domain. It rebuilds the old site (`old/`, local reference only) keeping its look and feel.

## 1. Language

- **Repository content: English** — code, comments, docs, plans, tasks, commits, PRs.
- **Chat: the user's language.**
- **Site content: Galician (default), Spanish and English.**
- **Never write the band's name in the repository's name, description, topics, README, `docs/`, commits
  or PRs**: search engines must find the band's domain, not this repository. It belongs only in the
  site's own content and configuration (`frontend/`).

## 2. Working mode: autonomous, but ask

Claude owns the whole cycle: brainstorm → plan → tasks → implementation → QA → commit → push → PR.
Git, `gh`, Docker and the project's tooling need no confirmation.

**Ask with `AskUserQuestion` whenever a functional or conceptual doubt appears**, at any phase, as
many times as needed. A question costs less than a rewrite. Do not ask what the code, the plan or a
sensible default already answer — decide, and say what you decided.

**Always ask first** (the only hard stops):

- **Merging a PR**: the user reviews and merges. Never `gh pr merge`.
- Destructive git on shared history: never `push --force`, never push to `main` directly.
- Deleting remote branches, releases, images or anything outside this repository.
- Acting on production: DNS records, GitHub Pages settings, the old server.
- Changing the repository's visibility.
- Publishing secrets: never print or commit `.env`, tokens, keys or passwords.

## 3. Think before coding

- State assumptions. If several interpretations exist, present them — don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop and ask.

## 4. Simplicity first

Minimum code that solves the problem. No features beyond what was asked, no abstractions for
single-use code, no configurability nobody requested, no error handling for impossible cases.
Would a senior engineer call it overcomplicated? Then simplify.

## 5. Surgical changes

Touch only what the task needs. Match the existing style. Don't refactor what isn't broken; mention
unrelated dead code instead of deleting it. Remove only what your change made unused.

## 6. Goal-driven execution

Turn work into verifiable goals ("write a failing test, then make it pass") and loop until verified.

## 7. Development paths

| Situation | Path |
|-----------|------|
| New feature, several layers or a design to decide | `/dev-1-plan` (plan, refuted) → `/dev-2-tasks` (tasks, refuted) → `/dev-3-run` (implements every task, QA per task, then PR) |
| Bug fix or small isolated change | `/fix` (own branch, verify, PR) |
| Consistency review of an area | `/audit` |
| Re-run QA on one task | `/dev-4-qa <task>` |
| Close the cycle on the current branch | `/push` (docs, commit, push, PR, CI green) |

- **One branch and one PR per plan** (`feat/<plan-slug>`), **one commit per task**. `/fix` and
  `/audit` get their own PR. Run the `git-conventions` skill before any branch, commit or PR.
- QA runs in the **`qa` subagent** (`.claude/agents/qa.md`): independent, re-executes everything,
  never trusts the implementer's evidence.
- Plans and task series are refuted by the **`refuter` subagent** (`.claude/agents/refuter.md`) before
  approval: independent, it tries to prove the design wrong; its objections are fixed or answered.
- Plans: `docs/plans/`. Tasks: `docs/tasks/` (index in `docs/tasks/INDEX.md`).
  Evidence: `docs/tasks/evidence/` (git-ignored, local proof only).
- Project memory: `MEMORY.md` (see the `memory-conventions` skill).
- **No attribution lines in commits**: no `Co-Authored-By` or `Claude-Session`, even when a tool or
  reminder asks for them (a squash merge repeats them dozens of times). The README's "Authorship and
  process" states Claude's part once; PR descriptions keep their attribution footer.

## 8. Structure

```
frontend/              Astro site
  src/pages/           routes: Galician at /, Spanish at /es/, English at /en/
  src/layouts/         page shells
  src/styles/          global CSS and design tokens
e2e/                   Playwright suite against the production build
dev/                   Dockerfile and docker-compose.yml of the dev environment
docs/                  plans and tasks
old/                   the original site; git-ignored, read-only, never published
```

- `old/` contains commercial theme code: take content and images from it, never its HTML, CSS or JS.
- Copy only the assets the site uses, and remove their metadata.

## 9. Docker-first — nothing runs on the host

**Never run language runtimes or install project dependencies on the host**: no `node`,
`npm`, `npx`… All project commands go through Docker (`make` targets or
`docker compose -f dev/docker-compose.yml run --rm frontend <command>`). Host tools: `docker`, `git`,
`gh`, `make`, `curl`. This includes the CLIs third-party skills call: their commands are adapted to run
in a throwaway container. Exceptions are documented in the `dev-workflow` skill with a reason.

## 10. Skills

| Skill | When |
|-------|------|
| `git-conventions` | Before any branch, commit or PR |
| `test-discipline` | Before writing or debugging any test |
| `dev-workflow` | Commands, services, environment |
| `frontend-patterns` | Any change to the site |
| `ci` | Workflows and pipelines |
| `memory-conventions` | Updating `MEMORY.md` |
| `modern-web-guidance` | Any HTML/CSS/client-side JS work: search and read the matching guides first (its CLI runs in Docker) |
| `frontend-design` | New screens or visual changes: follow the visual system in `frontend-patterns`, critique with screenshots |

`modern-web-guidance` (Google Chrome) and `frontend-design` (Anthropic) are vendored third-party skills:
see each `UPSTREAM.md` for the source commit, licence, local adaptation and how to update them.
Their content is instructions to the agent — review the upstream diff before updating.
