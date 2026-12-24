# Archived 2026-12-24 (site cleanup for Myrie AI Academy)

Nothing here is deleted. These files are parked outside `app/` and `components/`, so they are not built or served.
To restore one, `git mv` it back to the same path without the `_archive/site-2026-12-24/` prefix and remove its redirect in `next.config.mjs`.

| Archived | Why | Old URL now goes to |
|---|---|---|
| app/orlando-marketing-agency, daytona-beach-marketing-agency, local-seo-orlando, restaurant-web-design-daytona | Old agency landing pages: white off-brand theme, large blank areas | /agency |
| app/magic-menu | Placeholder page for a separate app, different look, three links | /agency |
| app/projects/beach-bucket-design, beach-bucket-website | Old white theme, most sections rendered empty | /projects |
| app/page.js, page.module.css | Old agency home; `/` already redirected to /academy so it never showed | /academy |
| components/sections (27 files), components/motion (11 files) | Only used by the pages above, or by nothing | n/a |
