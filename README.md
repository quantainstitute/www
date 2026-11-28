# QuantaInstitute Jekyll Website

Official website source for **QuantaInstitute** — *Open research, tools, and publications on computation, data systems, and applied AI.*

## Structure

* `_config.yml` — Site metadata, collections (`publications`, `tools`), and plugin settings.
* `_data/` — Navigation links (`navigation.yml`) and core research pillars (`research_areas.yml`).
* `_publications/` — Academic papers, preprints, abstracts, and BibTeX entries.
* `_tools/` — Open-source libraries, installation commands, and documentation links.
* `_posts/` — Technical blog posts and research notes.
* `_layouts/` & `_includes/` — Responsive HTML templates with built-in MathJax support.
* `assets/css/main.css` & `assets/js/main.js` — Custom styling and client-side filtering.

## Local Development

1. Ensure Ruby (`>= 3.0`) and Bundler are installed.
2. Install dependencies:
   ```bash
   bundle install
   ```
3. Run the local Jekyll server:
   ```bash
   bundle exec jekyll serve
   ```
4. Open `http://localhost:4000` in your browser.
