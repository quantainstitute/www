# QuantaInstitute Jekyll Website

Official Jekyll site template for **QuantaInstitute** — *Open research, tools, and publications on computation, data systems, and applied AI.*

## Customization Guide

1. **Logo**: Replace `assets/images/logo.svg` with your official logo file (or update the `<img src="...">` path in `_includes/header.html`, `_includes/footer.html`, and `_includes/head.html`).
2. **Site Settings & GitHub Link**: Edit `_config.yml` to add your `url`, `email`, and `github_url` (GitHub links automatically appear in the header and footer once `github_url` is set).
3. **Publications**: Add Markdown files to `_publications/` (see `_publications/2026-11-sample-publication.md` for front-matter fields).
4. **Tools**: Add Markdown files to `_tools/` (see `_tools/sample-tool.md` for front-matter fields).
5. **Blog Posts**: Add dated Markdown files (`YYYY-MM-DD-slug.md`) to `_posts/`.

## Local Development

```bash
bundle install
bundle exec jekyll serve
```
