# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Gayathri Rajamohan's cybersecurity portfolio (https://defendwithgr.github.io). It is a Jekyll 4 site built on the **al-folio** theme. The public front end is a custom retro "desktop" (icons on a wallpaper; double-click opens a window). That desktop replaces al-folio's normal look. README.md, INSTALL.md, CUSTOMIZE.md and FAQ.md are al-folio's upstream docs and say nothing about the desktop.

Working branch: `portfolio-redesign`. The previous site design is on `terminal-redesign`. The live site is served from the **`gh-pages`** branch, which holds prebuilt HTML.

## Desktop architecture (the part that spans files)

- **`_desk/` collection** (declared in `_config.yml` under `collections.desk`) holds every desktop page as markdown.
  - Front matter `layout: retro-page` plus a `permalink`.
  - Docs with `desk_icon`, `desk_label` and `desk_order` show up as desktop icons, sorted by `desk_order`.
  - Docs without those fields (blog articles and project write-ups) still get a hidden window but no icon.
- **`_layouts/desktop.liquid`** renders the home page (`/`, via `_pages/desktop.md`).
  - It loops over `site.desk` to output the icons (`data-win="win-<slug>"`).
  - It also outputs one hidden `<section class="window" id="win-<slug>" data-url="<permalink>">` per doc, with the doc's rendered `{{ d.content }}` inside. This works because collections render before pages.
- **`_layouts/retro-page.liquid`** renders each `_desk` doc at its own permalink as a standalone single window. This keeps old URLs like `/awards.html` and `/projects/vapt/` working.
- **`assets/js/desktop.js`** contains all window-manager behaviour:
  - Icons: select on click, open on double-click.
  - Windows: cascade placement, drag, minimise, maximise and close, plus taskbar buttons.
  - A `/#<slug>` URL opens that window on load.
  - Same-origin links inside a window open the matching window instead of navigating away (matched against `data-url`).
- **`assets/css/desktop.css`** holds all desktop styling: wallpaper, windows, taskbar, `.prose` content, the `term-*` prompt classes used in the markdown, video and photo grids, and the mobile layout.
  - Neither file goes through al-folio's SCSS or JS pipeline.

To add a desktop page: create `_desk/<name>.md` with a permalink, and add the `desk_*` fields if it needs an icon. Link to it from other windows by its permalink.

The al-folio pages (`_pages/*` other than desktop.md, `_posts/`, `_projects/`, `_news/` etc.) still build with the stock theme. They are mostly template sample content that the desktop doesn't link to.

## Build & deploy

The GitHub Actions workflow (`.github/workflows/deploy.yml`) is currently broken. It pins Ruby `3.3.5`, which the runner image no longer has. A fix to `"3.3"` sits on local branch `workflow-ruby-fix`, but pushing it needs a `gh` token with the `workflow` scope. GitHub Pages' legacy builder can't build al-folio's plugins. Until the workflow is fixed, deploy by building locally:

```sh
bundle install
pip install nbconvert            # jekyll-jupyter-notebook needs `jupyter nbconvert` on PATH
brew install imagemagick         # used by jekyll-imagemagick

JEKYLL_ENV=production bundle exec jekyll build   # slow: ~10 min (imagemagick + scholar)
npx --yes purgecss@6.0.0 -c purgecss.config.js   # strips unused CSS in _site (the workflow does this too)
```

Then copy `_site/` into a worktree of `gh-pages` (`rsync -a --delete --exclude .git`), keep a `.nojekyll` file at its root, commit and push. Pages may need a manual rebuild: `gh api -X POST repos/defendwithgr/defendwithgr.github.io/pages/builds`.

- For a CSS-only change you can skip the full rebuild: copy the file into `_site/assets/css/`, rerun purgecss, then deploy.
- For a local preview, run `bundle exec jekyll serve` (or `docker compose up`). Look at the desktop over HTTP, not `file://`, because asset paths are root-relative.

`gh` resolves to the upstream al-folio fork parent by default, so always pass `-R defendwithgr/defendwithgr.github.io`.

## Formatting

Prettier (with `@shopify/prettier-plugin-liquid`) is enforced through `.pre-commit-config.yaml`. Run `npx prettier --write <files>`. There are no tests.
