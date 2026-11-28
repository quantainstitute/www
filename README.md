# QuantaInstitute Website

Official Jekyll website for **QuantaInstitute** — *Open research, tools, and publications on computation, data systems, and applied AI.*

## Structure

* `assets/images/logo.png` & `assets/images/favicon.png` — Official QuantaInstitute emblem.
* `assets/css/main.css` — Pure dark technical UI theme built around the emblem's Deep Navy (`#0f2744`) and Royal Blue (`#3667a6`) palette.
* `research.html` & `_data/research_areas.yml` — Core research pillars (`Computation`, `Data Systems`, `Applied AI`).
* `_tools/` — Open-source repositories (`quantainstitute/nexora`, `quantainstitute/notebooks-gallery`).
* `_publications/` — Publications collection with MathJax and one-click BibTeX copy.
* `_posts/` — Blog and research dispatches.
* `.github/workflows/pages.yml` — Automated GitHub Pages build and deployment workflow.

## Local Development

```bash
bundle install
bundle exec jekyll serve
```
