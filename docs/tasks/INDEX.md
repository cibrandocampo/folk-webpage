# Task index

## Series T001–T011 — Site rebuild
Plan: [docs/plans/site-rebuild.md](../plans/site-rebuild.md) · Branch: `feat/site-rebuild`

**Before T001**: the skeleton is committed on `main` and the plan and tasks on `feat/site-rebuild`.
**No push, `/push` or PR** until the user approves creating the public repository: `/dev-3-run` commits
each task locally and skips its push step.

| ID | Title | Depends on | Status | QA |
|----|-------|------------|--------|----|
| T001 | Routes, languages, sitemap and 404 | — | Completed | Approved |
| T002 | End-to-end suite | T001 | In progress | — |
| T003 | Look: background, panel, menu, fonts and home | T002 | Pending | — |
| T004 | Transition from the home page to a section | T003 | Pending | — |
| T005 | Presentation, videos and contact | T003 | Pending | — |
| T006 | Live: members and photos | T003 | Pending | — |
| T007 | Gallery | T003 | Pending | — |
| T008 | Discography | T003 | Pending | — |
| T011 | Music: listening page | T008 | Pending | — |
| T009 | Structured data, sharing image and whole-site review | T004–T007, T011 | Pending | — |
| T010 | Deploy job and publishing guide | T009 | Pending | — |

Status: `Pending` → `In progress` → `Completed`. QA: `—` → `Approved` / `Returned (B1…)`.

```
T001 → T002 → T003 ─┬→ T004 ─┐
                    ├→ T005 ─┤
                    ├→ T006 ─┼→ T009 → T010
                    ├→ T007 ─┤
                    └→ T008 → T011 ─┘ (T009)
```
