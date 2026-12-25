# Task index

## Series T001–T011 — Site rebuild
Plan: [docs/plans/site-rebuild.md](../plans/site-rebuild.md) · Branch: `feat/site-rebuild`

The branch has a draft PR since T001. It stays a draft until the user has reviewed the finished site.

| ID | Title | Depends on | Status | QA |
|----|-------|------------|--------|----|
| T001 | Routes, languages, sitemap and 404 | — | Completed | Approved |
| T002 | End-to-end suite | T001 | Completed | Approved |
| T003 | Look: background, panel, menu, fonts and home | T002 | Completed | Approved |
| T004 | Transition from the home page to a section | T003 | Completed | Approved |
| T005 | Presentation, videos and contact | T003 | Completed | Approved |
| T006 | Live: members and photos | T003 | Completed | Approved |
| T007 | Gallery | T003 | Completed | Approved |
| T008 | Discography | T003 | Completed | Approved |
| T011 | Music: listening page | T008 | Completed | Approved |
| T009 | Structured data, sharing image and whole-site review | T004–T007, T011 | Completed | Approved |
| T010 | Deploy job and publishing guide | T009 | Completed | Approved |

Status: `Pending` → `In progress` → `Completed`. QA: `—` → `Approved` / `Returned (B1…)`.

```
T001 → T002 → T003 ─┬→ T004 ─┐
                    ├→ T005 ─┤
                    ├→ T006 ─┼→ T009 → T010
                    ├→ T007 ─┤
                    └→ T008 → T011 ─┘ (T009)
```
