# QuantaInstitute Website

Official Jekyll website for **QuantaInstitute** (`quantainstitute.org`) — *Open research, tools, and publications on computation, data systems, and applied AI.*

## Features

* **Transparent Brand Assets (`assets/images/`)**:
  * `logo-dark.png` — Transparent dark-mode emblem optimized for obsidian surfaces without background framing.
  * `logo.png` & `logo-original.png` — Transparent and original navy/blue emblem variants.
  * `favicon.png` — Transparent geometric favicon.
* **Bento Hero & Interactive Workspace**:
  * Asymmetric hero layout with an interactive `repos` / `domains` workspace switcher and native transparent emblem centerpiece.
* **Instant `Cmd+K` / `Ctrl+K` Search (`search.json`)**:
  * Zero-dependency client-side search across tools, research areas, publications, and blog posts.
* **Live GitHub Metadata Hydration**:
  * Progressive enhancement on tool cards and detail pages pulling primary language, star count, and last push date from `api.github.com/repos/quantainstitute/*`.
* **Automated CI & Link Checking (`.github/workflows/pages.yml`, `lychee.toml`)**:
  * Builds and deploys to GitHub Pages with integrated `lychee` link verification.

## Local Development

```bash
bundle install
bundle exec jekyll serve
```
