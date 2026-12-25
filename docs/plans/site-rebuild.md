# Site rebuild

Status: **implemented** (approved by the user on 2026-12-24; refuted twice, corrected: see Refutation). Publishing is
left to the user: `docs/publishing.md`.

Deviations from the plan, all asked for by the user while building: Spotify's player instead of our own audio files; Vimeo's
player in the page instead of links; the page-turning effect dropped, the title of each section writes itself; the
texts corrected and the English rewritten.

## Context

The band's site dates from 2012–2015. It is built on a commercial jQuery theme, does not adapt to
phones, keeps all its content in one URL per language and is served from a home server whose HTTPS
certificate fails. The band is no longer active. The goal is a new site with the same look and the same
content, responsive and accessible, hosted on GitHub Pages under the same domain.

## Decisions confirmed with the user

| Topic | Decision | Why |
|---|---|---|
| Technology | Astro, static | Fixed content, no backend |
| Look | Keep the original's look and feel | It is the band's image |
| Repository | `folk-webpage`, without the band's name | Search engines must find the domain |
| News | Removed | The band is no longer active |
| Contact | Same phone (confirmed), new email address given by the user | The old address is out of date |
| Social networks | Small Facebook and Instagram links, shown as icons, only on the contact page | User's choice |
| Wikipedia | Link to the band's article in the Galician Wikipedia, next to the social links | Given by the user as a reference |
| Photos | Use the current ones | The user is asking for the originals |
| Pages | One per section and language instead of a single page | Shareable, indexable, works without JavaScript |
| Music | A section of its own to listen to the songs; nothing plays on entering the site | User's choice |
| Audio | Spotify's player, loaded only when the visitor asks; no audio files of our own (changed on 2026-12-24; before, 16 own tracks) | User's choice: the 30 tracks are on Spotify, and the site neither stores nor republishes recordings |
| Hosting | GitHub Pages; the user changes the DNS | User's choice |
| Analytics | None | The old property no longer collects data |
| Contact QR code | Removed | User's choice |
| Existing texts | Corrected at the user's request; surnames and the dialect of the lyrics stay | They are the band's |
| Past members | Short list under the last line-up on the live page | The site becomes the band's archive |
| Facts from Wikipedia | Interesting facts missing from the old site may be added, in our own words | The band's side created the article; its text is still not copied |
| Structured data | JSON-LD: `MusicGroup` with the domain, Instagram, Spotify and Wikipedia; the records and the videos | Ties the name to the domain in search engines |

### Facts to add from the Wikipedia article

- The two founders and the origin of the name (the Roman camp of Aquis Querquennis).
- The 2001 demo recorded at Radio Galega's studios.
- Record labels: Zouma Records (2003 and 2007), Keltia Musique (2012), Phonos (2013).
- Guest musicians: 2013, the article's five plus María Moruja, whom the band's own text names; 2007 and
  2003, as in the article. The 2012 compilation has none.
- Five past members with their instruments: Pepe Quintas, Pepa Rodríguez, Lucía Rodríguez, Carlos Campos
  and Felipe Rodicio.

The new sentences are written in the three languages and shown to the user before publishing.

## Design

### Pages

| Section | gl | es | en |
|---|---|---|---|
| Home | `/` | `/es/` | `/en/` |
| Presentation | `/presentacion/` | `/es/presentacion/` | `/en/about/` |
| Live (members and their photos) | `/en-directo/` | `/es/en-directo/` | `/en/live/` |
| Gallery (21 photos) | `/galeria/` | `/es/galeria/` | `/en/gallery/` |
| Discography (4 records, track notes, lyrics) | `/discografia/` | `/es/discografia/` | `/en/discography/` |
| Music (one Spotify player) | `/musica/` | `/es/musica/` | `/en/music/` |
| Videos (5) | `/audiovisuais/` | `/es/audiovisuales/` | `/en/videos/` |
| Contact | `/contacto/` | `/es/contacto/` | `/en/contact/` |

Plus a redirect from `/uk/` to `/en/` (an HTML page: GitHub Pages has no server redirects) and a single
`404.html`, the only one GitHub Pages serves: a short message and a home link in each language, `noindex`,
without canonical or alternates.

One typed route map (section → slug per language) feeds the menu, the language switch, the `hreflang`
links and the sitemap alternates. The sitemap integration's own `i18n` option is not used: it pairs pages
by identical path and the slugs are translated.

### Look

```
Wide screen                             Phone
┌──────────────────────────────┐        ┌──────────────┐
│ lake photo, black and white  │        │ logo    menu │
│  ┌──────┬─────────────────┐  │        ├──────────────┤
│  │ logo │ Title           │  │        │ Title        │
│  │ menu │ content         │  │        │ content      │
│  │      │                 │  │        │              │
│  │ gl es│ (page scrolls)  │  │        │              │
│  └──────┴─────────────────┘  │        └──────────────┘
└──────────────────────────────┘
```

- Home: photo, panel with the logo and menu, and the scattered translucent squares.
- Entering a section: the 16 squares gather into the panel. CSS cross-document view transitions
  (`@view-transition { navigation: auto }`), not Astro's `<ClientRouter />`. Each square has a fixed
  position in the code and its own `view-transition-name`. Prototyped early, because it affects the markup.
  Browsers without support, and visitors who ask for reduced motion, get a plain page change.
- Menu: always open on wide screens and on the home page at any size. On section pages on a phone, the
  `nav` is a native popover opened by a button; wide screens override it with CSS. No JavaScript.
- Languages: written names instead of flags, linking to the same page in the other language.
- The background is the exception to "never enlarge": the file is 1280×800 and must fill the screen.
- Gallery: a grid; each photo opens in a native dialog with previous and next.

### Content

Texts per language in Markdown; shared data (records, tracks, videos, members) in typed files, so
nothing is written three times. Only the assets in use are copied from `old/`, and their
metadata is removed when copying, because the repository is public too: exiftool for images, in
a container and without re-encoding.
Contact details and links are in `frontend/src/data/`; the email in `old/` is out of date.
Track notes that are in Galician on the Spanish and English pages stay so, marked with `lang="gl"`.

Music: one Spotify player, on the music page only. It starts with a playlist of the best tracks, and the three
covers below it switch the same player to a whole record. Nothing loads from Spotify until the visitor presses
play. Tested without a session: 30 seconds of each track, some 35 requests and two cookies. So the page says
that full tracks need Spotify. The discography links to the music page.

### Fonts

Open Sans, self-hosted. The original's handwritten title font carries no licence, so a public repository
cannot include it: the titles use a similar handwritten font under an open licence, chosen by comparing
screenshots with the original, with every accent the three languages need.

### Publishing

A deploy job in GitHub Actions publishes the build from `main` after the checks and the end-to-end suite pass.

The work is done and committed locally on `feat/site-rebuild`, over a first commit on `main` with the
skeleton. Nothing is pushed until the user approves creating the public repository (Pages needs it public
on the free plan). Then:

1. Create the repository. **The user** makes the first push of `main` (Claude is not allowed to).
2. The user enables Pages with "GitHub Actions" as its source; otherwise the first deploy has nowhere to
   publish. Then push the branch and open the PR; the user merges it when CI is green.
3. The user adds the `TXT` record GitHub gives to verify the domain, and never removes it.
4. Once verified, set the custom domain in the Pages settings, and deploy again.
5. If the home server or router updates the DNS automatically (DynHost), switch that off.
6. DNS, by the user: replace the apex `A` records with GitHub's four `A` and four `AAAA`; delete the `A` of `www` and
   create a `CNAME` to the account's `github.io`. **MX and the other mail records are not touched.**
7. When GitHub issues the certificate (up to 24 hours), enforce HTTPS.
8. Keep the old server for a week. Rollback: apex and `www` to the home address that answers. On
   2026-12-24 only one of the two published addresses did; check again before the change.

## Scope

### Included
The pages above in three languages, responsive design, Spotify player, gallery, SEO basics (titles,
descriptions, `hreflang`, sitemap, sharing image), 404, end-to-end tests, deployment.

### Not included
CMS, contact form, analytics, news. New texts are limited to interface labels, image descriptions and the
facts listed above.

## Affected areas

| Area | Impact |
|---|---|
| frontend/ | The whole site |
| e2e/ | New Playwright suite, on Playwright's own image, against `astro preview` of the production build |
| dev/, Makefile | End-to-end service and `make e2e` |
| CI, Dependabot | End-to-end and deploy jobs (deploy needs both others); updates for `e2e/` |
| Outside the repository | GitHub Pages settings and DNS (by or with the user) |

## Implementation order

1. Route map, page stubs, language links, sitemap and 404.
2. End-to-end suite, so that every later task brings its tests.
3. Look: background, panel, menu, fonts and home.
4. Transition from the home page to a section.
5. Text pages: presentation, videos and contact. 6. Live. 7. Gallery. 8. Discography, then the music page (T011).
9. Structured data, sharing image and whole-site review.
10. Deploy job and publishing guide.

## Testing strategy

Types and build catch missing content and broken images. Playwright covers the behaviour, including the
absence of third-party requests. The user checks the look on their own phone, the music and the texts.

## Links

The addresses are in `frontend/src/data/links.ts`, because they contain the band's name.

## Risks

| Risk | Answer |
|---|---|
| Small photos look poor | Never enlarge them (except the background); swap the files if the originals appear |
| The new title font changes the look | Chosen side by side with the original; the user has the last word |
| Mail breaks when changing DNS | Only the web records change; check the MX before and after |
| The repository outranks the domain | Neutral naming; the project URL redirects to the domain |
| Old videos disappear from Vimeo | Check every link; tell the user about the dead ones |

## Refutation

First round, 2026-12-24: refuted, 13 objections, all accepted.

| Objection | Resolution |
|---|---|
| O1 The PR needs a remote `main` first | Local work first; the user pushes `main` when the repository is created |
| O2 Verifying the domain is itself a DNS change | Separate `TXT` step before the web records |
| O3 The rollback restored a dead address | Rollback to the address that answers |
| O4 Translated slugs break `hreflang` and the sitemap | One route map feeds everything |
| O5 The transition was not buildable as written | CSS transitions, named squares, early prototype |
| O6 Not every track has audio | No longer applies: Spotify has the 30 tracks |
| O7 Nothing cleaned the audio metadata | No longer applies: no audio files |
| O8 The title font has no licence | Open font instead |
| O9 "Never enlarge" contradicted the background | Explicit exception |
| O10 The phone home would be empty | Menu always open there; popover elsewhere |
| O11 One 404 page for three languages | Trilingual page, `noindex` |
| O12 The new email was not in the repository | `frontend/src/data/contact.ts` |
| O13 The end-to-end environment was missing | Added to the affected areas |

Second round, 2026-12-24, on the corrected plan and the tasks: O1–O13 resolved, 10 new objections, all
accepted: commits before the first task and no pushes until the repository exists; metadata removed from
the source images too; the end-to-end container uses `localhost` and tests the same build that is
published; realistic text comparisons; the band's name kept out of the task files; Pages enabled before
the first merge.

The user confirmed the two clips and the complete song, asked for a separate music section, and takes
care of the DNS.
