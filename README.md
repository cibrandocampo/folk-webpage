# folk-webpage

Static website of a folk band, in Galician, Spanish and English. Built with [Astro](https://astro.build).

## Development

Needs Docker and `make`; nothing else is installed on the host.

```bash
make dev-up   # http://localhost:14321
make qa       # lint, types and production build
make help     # every target
```

Merging to `main` publishes the site: see [docs/publishing.md](docs/publishing.md).

Conventions are in [CLAUDE.md](CLAUDE.md); plans in [docs/plans](docs/plans).

## Licence

The code is under the [MIT licence](LICENSE). The texts, photographs, recordings, covers and logo
belong to their authors and are not covered by it. The fonts are under the SIL Open Font License
(`frontend/public/licences/`).

## Authorship and process

Developed with Claude Code: the user decides and reviews, Claude plans, writes and tests the code.
