# T004 — Transition from the home page to a section

**Plan**: docs/plans/site-rebuild.md · **Depends on**: T003

## Context
On the original, choosing a section made the squares fly together and become the content panel. It is the site's signature gesture. `old/scripts/start.js` (`openItem`, `disperse`) shows the movement; do not reuse its code.

Read first: `CLAUDE.md`, the plan, the `frontend-patterns` skill and the matching `modern-web-guidance` guides.

## Objective
Going from the home to a section gathers the squares into the panel, and going back scatters them, with CSS only.

## Step 1 — Prototype
`@view-transition { navigation: auto; }` and one unique `view-transition-name` per square. Try first animating the squares with `::view-transition-old()` / `::view-transition-new()` keyframes, which needs no extra markup. If that cannot look right, add 16 decorative `aria-hidden` elements at the panel's position on section pages. Record the choice.

## Step 2 — Limits
At most 0.8 s, and the content must be usable as soon as it ends. Between sections: a short fade, with the panel still. Everything inside `@media (prefers-reduced-motion: no-preference)`. Browsers without support change page normally.

## DoD
1. Lint, types and build pass.
2. The full end-to-end suite passes three times in a row.
3. Chromium runs the transition from home to section (the `pagereveal` event has a `viewTransition`) and skips it with reduced motion.
4. Frames of the transition.

## Evidence
Files under `docs/tasks/evidence/T004/`.

| # | Command | File | PASS when |
|---|---------|------|-----------|
| 1 | `make qa` | `qa.txt` | exit 0, 0 errors |
| 2 | `make e2e` × 3 | `e2e.txt` | exit 0 three times, nothing skipped |
| 3 | `make e2e` | `e2e.txt` | both tests listed and passing |
| 4 | Playwright in the e2e container, with the animation slowed | `frames-*.png` | the squares travel to the panel; no flash or duplicate |

## Files
| File | Action |
|------|--------|
| `frontend/src/styles/`, home and section layouts | edit |
| `e2e/tests/` | edit |
| `MEMORY.md` | edit if a gotcha appears |
