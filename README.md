# Kaab Labs site (draft)

Private draft of the Kaab Labs landing page and the CRM demo. Not for clients until approved. Pages carry `noindex`.

- `/` landing page
- `/app/#/resumen` CRM demo (11 pages, sample data)

## Stack
Vite + React + Tailwind CSS 4 + shadcn/ui (components in `site-src/src/components/ui`). Dark mode by default, light mode via toggle.
Theme tokens live in `site-src/src/index.css`; brand files in `brand/`.

## Build
```
cd site-src
npm install
npm run build   # writes index.html, app/index.html and static/ to the repo root
```
GitHub Pages serves `main` / (root). Commit the build output.
`app/*.html` and `crm/*` are redirects kept for old links.
