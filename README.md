# Kaab Labs site (draft)

Static site served with GitHub Pages. Dark and light themes, with a toggle that
remembers the choice and follows the system setting by default.

- `index.html`: client-facing landing page with the animated WhatsApp and Instagram demo.
- `app/`: CRM demo for a sample business (Ferretería Luna): summary, live inbox,
  clients, client profile, funnel, tasks, calendar, catalog, knowledge base,
  billing and settings.
- `assets/kaab.css`: design tokens and shared components. `assets/app.css`: app shell.
  `assets/site.css`: landing layout. `assets/kaab.js`: theme, menu and demo interactions.
- `crm/`: redirects from the first version's URLs.

The app pages share one shell and are generated:

```sh
python3 tools/build_app.py
```

Edit `tools/build_app.py`, run it, and commit the generated `app/*.html`.

This is a draft: pages carry `noindex`, sample data, and placeholders in brackets.
