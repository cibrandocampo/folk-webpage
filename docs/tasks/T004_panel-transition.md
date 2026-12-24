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
At most 1.5 s (0.8 s at first; the user found it too fast), and the content must be usable as soon as it ends. Between sections: a short fade, with the panel still. Everything inside `@media (prefers-reduced-motion: no-preference)`. Browsers without support change page normally.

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

## Added at the user's request
- **Menu**: a light grey mark grows from the left under the pointer or the keyboard focus; the black one is only for the
  current section, and slides from the old
  section to the new one on a page change (from 768 px; phones use the pop-up menu).
- **Opening**: arriving from outside the site, the photo appears out of the black and the squares fly out of the
  panel. It does not repeat when coming back from a section, by link or with the back button; a reload repeats it.
- **Between sections**: the panel stays, the old content fades out and the title writes itself, as if by hand. A
  page turning like a book's was tried first and rejected by the user.

## Implementation evidence
| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | `make qa` | `qa.txt` | exit 0 |
| 2 | Suite × 3 | `e2e.txt` | 251 tests each, exit 0 |
| 3 | `transitions.spec.js`: transition per origin, at most 1.5 s, final font on the first frame, opening, title, menu marks, reduced motion | `e2e.txt` | PASS |
| 4 | Frames at 1280 and 360 px (`vt2.mjs`) | `frames-desktop/`, `frames-phone/` | PASS |

### Decisions
- No extra markup on the sections: the squares' transition groups are animated to the panel's position, which
  `base.css` holds in `--content-*`.
- "CSS only" has one exception, small inline scripts (Base and Home). CSS cannot tell where the visitor comes from,
  and that decides between opening, scattering and staying still. Without it the page change is still correct.

## QA — RETURNED (round 1)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | Lint, types and build (`make qa`, exit 0) | `docs/tasks/evidence/T004/qa/qa.txt` | PASS |
| 2 | `make e2e` three times: 247 passed each, none skipped, exit 0 | `docs/tasks/evidence/T004/qa/e2e.txt` | PASS |
| 3 | Back, forward, reload, outside referrer, section first, second click during a transition | `docs/tasks/evidence/T004/qa/behaviour.txt` | PASS |
| 4 | Menu states: normal, reduced motion and forced colours | `docs/tasks/evidence/T004/qa/behaviour.txt` | PASS |
| 5 | Longest transition 1.45 s | `docs/tasks/evidence/T004/qa/frozen.txt` | PASS |
| 6 | Frames at 1280, 768 and 360 px, pages not scrolled | `docs/tasks/evidence/T004/qa/shots/sheet-*.png` | PASS |
| 7 | Frames between sections, leaving a long page scrolled down | `docs/tasks/evidence/T004/qa/shots/sheet-*-long.png` | FAIL |
| 8 | WebKit, on video | `docs/tasks/evidence/T004/qa/shots/video-webkit.png` | PASS |
| 9 | Transitions run with the cache headers of GitHub Pages and 0 to 100 ms of delay: 60 of 60 | `docs/tasks/evidence/T004/qa/latency.txt` | PASS |
| 10 | Faults turn the suite red: opening, menu colours, duration, title, reduced motion detected; two not | `docs/tasks/evidence/T004/qa/mutations.txt` | FAIL |
| 11 | Firefox: pages and transition work; its frames could not be recorded reliably | `docs/tasks/evidence/T004/qa/behaviour.txt` | NEEDS USER |

### Blockers
- **B1**: `e2e/tests/transitions.spec.js`, "the site opens with an animation, but not when coming back to the
  home" — expected: it fails if the back button replays the opening. Found: without `type !== 'back_forward'` in
  `Home.astro`, 247 passed, exit 0. The test goes back to a home that was reached by a link, whose referrer is
  the site itself, so there is no opening in any case. Go back to the home that was opened from outside.
- **B2**: `frontend/src/styles/transitions.css`, `turn` — expected: "no flash or duplicate". Found: leaving a section
  scrolled down, the new title is written in its final place while the new content is still sliding there
  (0.7 s), so for part of the transition the title is drawn over the text (`sheet-1280-long.png`,
  `sheet-768-long.png` and `sheet-360-long.png`, `b-turn-500` and `c-language-400`). The menu stays in sight on long
  pages, so this will be common once the sections have content. Test it with a long page.
- **B3**: the black mark sliding between entries, asked for by the user, has no test: with
  `view-transition-name: current` removed from `Menu.astro`, 247 passed, exit 0.

### Observations
- With Chromium's own network throttling (60 ms) over `astro preview`, most page changes lose the transition
  ("ViewTransition opt-in disabled", `qa/skipped.txt`). It does not happen with GitHub Pages' cache headers; without
  cache, 1 of 60 was lost. In the same test with the `@view-transition` rule inline in the head, none was.

### Fix after round 1
- B1: the test goes back to the home that was opened from outside.
- B2: after scrolling, the old content and title stay where they were until they have faded; the new ones then appear already in place. Two tests with a long page.
- B3: a test checks that the black mark moves between entries.
- The `@view-transition` rule is now inline in the head, as suggested.
- Each fault, injected in a copy, turns the suite red: `mutations.txt`. The suite now has 251 tests.

## QA — APPROVED (round 2)

**Date**: 2026-12-24

| # | Check | Evidence | Result |
|---|-------|----------|--------|
| 1 | B1: the suite fails if the back button replays the opening (exit 2) | `docs/tasks/evidence/T004/qa/round2/mutations.txt` | PASS |
| 2 | B2: leaving a long page scrolled down, at 1280 and 360 px, to another section and to another language, the title never touches the text. Stopped frames from 0 to 900 ms, and video from about 400 ms on | `docs/tasks/evidence/T004/qa/round2/shots/long-*.png` | PASS |
| 3 | B2: without the new rule, both long page tests fail (exit 2) | `docs/tasks/evidence/T004/qa/round2/mutations-b2.txt` | PASS |
| 4 | B3: the suite fails if the black mark does not slide (exit 2) | `docs/tasks/evidence/T004/qa/round2/mutations.txt` | PASS |
| 5 | The opt-in rule inline in the head: the suite fails if it is switched off | `docs/tasks/evidence/T004/qa/round2/mutations.txt` | PASS |
| 6 | Lint, types and build (`make qa`, exit 0) | `docs/tasks/evidence/T004/qa/round2/qa.txt` | PASS |
| 7 | `make e2e` three times: 251 passed each, none skipped, exit 0 | `docs/tasks/evidence/T004/qa/round2/e2e.txt` | PASS |
| 8 | The transitions in a real Firefox | — | NEEDS USER |

The other checks of round 1 were not repeated: these changes do not touch them.

### Observations
- Removing only `step-end` is not detected: the old text would slide while it fades, but the title would still
  be written over settled content (`round2/mutations.txt`, "content slides under the title").
- On phones, leaving a page scrolled down, the header comes in from light grey for some 150 ms.
