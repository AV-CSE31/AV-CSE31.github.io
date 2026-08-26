# AV-CSE31.github.io

Personal portfolio for **Ashish Vishwakarma** — a hand-built static site, no framework,
no build step. Drop it on GitHub Pages and it runs.

**Live (once Pages is enabled):** https://av-cse31.github.io

---

## What's here

```
index.html              the whole site — one page, five sections
assets/css/style.css    design tokens + all styling (dark & light themes)
assets/js/main.js       scroll progress, scrollspy, reveals, project filter, theme toggle
assets/fonts/           self-hosted Instrument Serif, Archivo, IBM Plex Mono (woff2)
assets/img/favicon.svg
robots.txt / sitemap.xml / .nojekyll
```

No dependencies. No `npm install`. Nothing to compile.

## Design

An "assurance console" — the visual language borrows from the work itself: a hairline
grid, instrument typography, and a signal palette taken straight from a fail-closed
decision algebra (`ALLOW` green / `HOLD` amber / `DENY` red).

- **Instrument Serif** for the display type, **Archivo** for body, **IBM Plex Mono** for
  labels and metadata. All self-hosted — no third-party request at runtime, no FOUT.
- Dark by default, light theme available; follows the OS until the visitor picks one,
  then remembers it in `localStorage`.
- Respects `prefers-reduced-motion`. Has a print stylesheet.
- Zero console errors; no horizontal overflow from 390px to 1440px.

## Publishing to GitHub Pages

1. Merge this branch into `main`.
2. **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`.**
3. Give it a minute. It's live at `https://av-cse31.github.io`.

Because the repo is named `<username>.github.io`, it serves at the bare domain — no
project subpath, no `base` config to set.

### Custom domain (optional)

Add a `CNAME` file at the repo root containing just the domain, point a `CNAME` DNS
record at `av-cse31.github.io`, then tick "Enforce HTTPS" in Settings → Pages.

## Editing

### Add a project

In `index.html`, find `<div class="projects" id="projects">`. Copy any
`<article class="project">` block and edit it. The pieces that matter:

```html
<article class="project" data-tags="agents verification" data-reveal>
  <span class="project__no serif">08</span>          <!-- running index -->
  ...
  <p class="chips mono"><span>Tech</span>...</p>      <!-- stack chips -->
  <p class="project__metrics mono">...</p>            <!-- right-hand column -->
  <a class="project__link" href="...">Source <i>↗</i></a>
</article>
```

`data-tags` drives the filter bar. Valid tags: `agents`, `verification`, `security`,
`research`, `systems`. To add a new one, add a matching
`<button class="filter__btn" data-filter="yourtag">` to the filter row — the JS picks it
up automatically.

### Change the colours

Everything lives in the token blocks at the top of `assets/css/style.css`:
`:root { … }` for dark, `:root[data-theme="light"] { … }` for light. Change `--allow`
and the accent follows across the whole site.

### Swap a font

Fonts are self-hosted in `assets/fonts/`. Replace the `.woff2` files and the matching
`@font-face` rules in `assets/fonts/fonts.css`, then update `--sans` / `--serif` /
`--mono` in `style.css`.

## Before you publish — details worth confirming

A few facts were assembled from public sources rather than supplied directly. Search
`index.html` for `EDIT:` comments. Specifically:

- **SigmaRed start year** — the trajectory entry currently shows no date range.
- **LinkedIn URL** — verify the slug in the contact section points at the right profile.
- **M.Tech dates (2018–2020)** and the degree description.

Everything else — repository names, licences, line counts, test counts, the PyPI
package — was counted from the repositories themselves.

## Local preview

```bash
python3 -m http.server 8000
# → http://localhost:8000
```
