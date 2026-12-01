---
name: dsa-page
description: How to assemble and build the final DSA topic HTML page from content files, keep topic links across all pages, and the hub page.
user-invocable: false
---

# Building the page

The HTML shell, CSS and JS are shared (`dsa/_kit/template.html`, `dsa-kit.css`, `dsa-kit.js`), so every topic
page has all styles and scripts and links to every other topic automatically (from `dsa/_kit/topics.js`).

## Steps
1. Write `dsa/<slug>/content/meta.json`: `title` (English topic name), `tagline` (one Tanglish line that sells
   the topic), `icon` (one emoji).
2. Run `node dsa/_kit/build-page.mjs <slug>` (add `--no-ready` when the orchestrator says several topics build in parallel). It:
   - fills `template.html` with meta + `content/script.html` → `dsa/<slug>/index.html`
   - sets `ready: true` for the topic in `dsa/_kit/topics.js` (so all other pages now link to this page instead of its README)
   - rebuilds the hub `dsa/index.html`
3. If it prints "Missing content files", report which ones to the orchestrator (don't write them yourself).
4. Open the page with Playwright (or run `node dsa/_kit/check-page.mjs <slug>`) and fix only `[dsa-page-builder]` failures.
5. If the shared kit itself has a bug that affects all pages (CSS overflow, JS error in dsa-kit.js), fix it in
   `dsa/_kit/` and tell the orchestrator, since it changes every page.

Never hand-edit `dsa/<slug>/index.html`; it is regenerated on every build.
