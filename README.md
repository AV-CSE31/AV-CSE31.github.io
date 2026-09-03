# AV-CSE31.github.io

Personal site for **Ashish Vishwakarma**. A single static page — no framework, no build
step, and no JavaScript at all.

**Live:** https://av-cse31.github.io

---

## Contents

```
index.html              the whole page
assets/css/style.css    ~200 lines: tokens, document layout, print rules
assets/fonts/           self-hosted Source Serif 4 and IBM Plex Mono (woff2)
assets/img/favicon.svg
robots.txt / sitemap.xml / .nojekyll
```

Nothing to install, nothing to compile.

## Design notes

Set as a technical document rather than a landing page: one column of text with a
metadata rail beside it, and nothing that moves.

- **Source Serif 4** for text, **IBM Plex Mono** for metadata and labels. Self-hosted,
  so the page makes no third-party request.
- Light and dark palettes via `prefers-color-scheme`. No theme toggle, because that
  would need JavaScript for a preference the browser already knows.
- Prose is held to a ~68-character measure. Metadata uses tabular figures so the rail
  columns line up.
- The print stylesheet expands link URLs after their text, so a printed copy stays useful.
- No JavaScript means no scroll effects, no reveal animations, and no way for the page
  to break with a script error.

## Publishing

Already deployed. GitHub Pages serves `main` from the repository root; pushing to `main`
redeploys automatically, usually within a minute.

Because the repo is named `<username>.github.io`, it serves at the bare domain with no
project subpath.

### Custom domain

Add a `CNAME` file at the repo root containing just the domain, point a `CNAME` DNS
record at `av-cse31.github.io`, then enable "Enforce HTTPS" under Settings → Pages.

## Editing

### Add a project

Copy any `<article class="entry">` block inside `<section id="work">`. Each has two parts:

```html
<article class="entry">
  <div class="entry__rail">          <!-- year, then a short facts list -->
    <p class="mono">2026</p>
    <dl class="facts mono">
      <div><dt>Language</dt><dd>Python</dd></div>
    </dl>
  </div>
  <div class="entry__body">          <!-- title, one-line summary, prose, links -->
    <h3>Name</h3>
    <p class="entry__sub">One sentence on what it is.</p>
    <p>…</p>
    <p class="entry__links"><a href="…">Source</a></p>
  </div>
</article>
```

Keep fact values short — roughly 18 characters, or they wrap in the rail.

### Change the palette

All colours are custom properties in the two token blocks at the top of `style.css`:
`:root` for light, the `prefers-color-scheme: dark` block for dark. Change a value in
both and it propagates everywhere.

### Swap a typeface

Replace the `.woff2` files in `assets/fonts/`, update the matching `@font-face` rules in
`assets/fonts/fonts.css`, then change `--serif` or `--mono` in `style.css`.

## Unverified details

Three facts came from public sources rather than from Ashish directly. They are marked
with `EDIT:` comments in `index.html`:

- **SigmaRed start year** — the experience entry currently shows no date range.
- **LinkedIn URL** — confirm the slug points at the right profile.
- **M.Tech dates (2018–2020)** and the specialisation.

Everything else — repository names, licences, test counts, the PyPI package — was read
from the repositories themselves.

## Local preview

```bash
python3 -m http.server 8000
# → http://localhost:8000
```
