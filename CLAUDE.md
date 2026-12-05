# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal website served by GitHub Pages straight from `master`. It is plain static HTML/CSS/JS with jQuery (`jquery-3.3.1.min.js`). There is no build step, no package manager and no tests. To preview it, serve the repo root, for example `python3 -m http.server`. Pages use absolute paths such as `/blog`, so opening files directly with `file://` breaks them.

## Structure

- `index.html` / `index.js` / `styles.css` / `layout.css`: the home page. `index.js` dynamically imports `projects/data.js` to render the featured project cards (`featured: true`; Vibinex is filtered out because it is shown separately).
- `projects/`: the projects page. `data.js` exports `projectsData` (`categories` and `projects`), the single source of truth for project entries. To add a project, add an entry there and put its logo in `images/logos/`.
- `blog/`: a single-page blog.
  - `blog/index.html` + `blog.js` load a category list from `blog/list_pages/<cat>.html` over AJAX, then load the article HTML into `section#content`.
  - `blog/articles/*.html` are standalone article pages that use `article_styles.css` + `article.js`. `article.js` fills in the date from `<meta name="date">` and adds view and like counters, keyed by `article-id`. Counters come from the self-hosted Cloudflare Worker at `counter.avikalp.workers.dev` (repo: avikalpg/counterapi-worker); `/counter.js` is the drop-in replacement for counterapi.com's `c.js` and hydrates `.counterapi` elements.
  - `blog/template.html` is the starting point for new articles.
- `src/blog_lists.py` generates the files in `blog/list_pages/`. Do not edit those files by hand.

## PWA

The site is installable as a PWA: `manifest.webmanifest` and `sw.js` live at the root, with icons in `images/icons/` plus `favicon.ico` and `apple-touch-icon.png` at the root (all made from `images/logos/avikalp_logo-highres.png`). Only the three main pages (`index.html`, `projects/index.html`, `blog/index.html`) carry the icon, manifest and service-worker tags in their `<head>`; copy that block into any new top-level page. Blog articles and the `archive/` pages deliberately don't have the block: browsers fetch `/favicon.ico` and `/apple-touch-icon.png` from the site root automatically, and `blog/article.js` registers the service worker for articles (archive pages don't get offline support). `sw.js` is network-first; bump `CACHE_NAME` if you ever need to clear visitors' caches.

## Blog workflow

1. Copy `blog/template.html` into `blog/articles/`. Name it `YYYYMMDD_slug.html` (recent convention).
2. Fill in every meta tag: `article-id` (must be unique, used for counters), `title`, `image`, `description`, `tags` (comma-separated, from `tec, art, fit, ent, sdg`) and `date` (format `DDth MMM YYYY`, parsed by `src/parse_date_string.py` for sorting).
3. Regenerate the lists (the script uses relative paths, so it must be run from `src/`):
   ```
   pip install -r src/requirements.txt
   cd src && python3 blog_lists.py
   ```
   The GitHub Action `.github/workflows/blog_list_update.yml` runs this automatically on PRs from this repo and commits the result back to the PR branch (it can't push to branches of PRs from forks). Pull before you push again.

Missing `title`, `description` or `tags` meta makes the script crash. Unknown tags raise a `KeyError`.

## Analytics

Google Analytics (`G-QPXD79N14E`) is wired up inline in `index.js` and `blog.js`. Blog navigation sends custom `gtag` events.
