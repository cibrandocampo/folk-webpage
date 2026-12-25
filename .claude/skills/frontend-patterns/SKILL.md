---
name: frontend-patterns
description: Frontend conventions of this site — Astro structure, languages and routes, content, images, music, the visual system inherited from the original site, accessibility and privacy. Use when writing or reviewing anything under frontend/.
---

# Frontend patterns

## Stack

Astro (static output) · TypeScript strict · plain CSS · ESLint 9 (jsx-a11y) · Prettier.
No UI framework and no CSS framework. HTML and CSS first; a small `<script>` only when the platform
cannot do it, and every page must be readable without JavaScript.

## Languages and routes

- Galician at `/`, Spanish at `/es/`, English at `/en/`. URLs end in `/`. `/uk/` (old site) redirects to `/en/`.
- Every page exists in the three languages. The language switch leads to the same page, not to the home.
- `<html lang>`, canonical and `hreflang` come from the layout. Mark text in another language with `lang`
  (song titles, lyrics and the track notes left untranslated are Galician on every version).
- Slugs are translated: menu, language switch, `hreflang` and sitemap all read the one route map. Never write a path by hand
  (except the links to the videos page in `content/about/`, which are Markdown and have a test).

## Content

- Texts come from `old/` and are the band's, corrected at the user's request (T008), with the English rewritten:
  do not rewrite them further. Report mistakes, do not silently fix them. Surnames and lyrics' dialect stay.
- Texts that change by language live apart from data that does not (track lists, Spotify ids, video links).
- Never invent facts, names or dates about the band.

## Images and music

- Images through Astro's `<Image>` / `<Picture>` from `src/`, so they are resized and lose their metadata.
  Never upscale, except the full-screen background. The originals are small: lay them out at a size they can fill.
- Source files are public too: remove metadata when copying them into the repository, without re-encoding
  (`exiftool -all= --icc_profile:all`, in a container).
- Icons: `Icon.astro`, inline and decorative; an icon alone in a link or button needs `aria-label` and `title`.
- `alt` describes the picture in the page's language; decorative images get `alt=""`.
- Music: Spotify's player, on the music page only. No audio files of our own. Never play anything automatically.

## Visual system (from the original site)

- Full-screen black and white photo of the lake, fixed behind everything.
- White panel with square corners: logo, menu and languages on the left, content on the right.
- Handwritten titles (an openly licensed font; the original's has no licence), Open Sans body, uppercase menu, black background on the active or hovered entry.
- Translucent white squares scattered over the photo on the home page: the one decorative gesture.
- Palette: black, white and greys. Colour comes from the photos and covers.
- Small screens: the panel takes the full width, the menu collapses into a
  native popover on section pages (never on the home), the page scrolls normally.
  No inner scroll areas at any size, except the open menu when a phone in landscape cannot show it whole.

## Accessibility (WCAG 2.2 AA)

Contrast 4.5:1 for text and 3:1 for controls; visible focus; targets of at least 44 px on touch;
one `h1` per page; full keyboard use of menu and gallery; `prefers-reduced-motion` respected;
no horizontal scroll at 320 px.

## Privacy

No analytics, cookies, embeds or third-party requests on load. The Spotify, Vimeo and YouTube players load only when
the visitor presses play. Where there is a player there is no text link to the same thing. Fonts are self-hosted. Social networks
are plain links, shown as icons on the contact page.
