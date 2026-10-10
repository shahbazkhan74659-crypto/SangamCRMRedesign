# Sangam CRM — Frontend Redesign

A frontend-only, static-data clone/redesign of [Sangam CRM](https://developer11.sangamcrm.com/), built with
React + Vite. No backend, no database — every list and record is generated from seeded mock data so the UI
behaves consistently across reloads. Full design/research log: `../RedesignSangam.md`.

## Stack

- React 19 + Vite 8
- `react-router-dom` for client-side routing
- `ag-grid-community` / `ag-grid-react` for the list-view data grids
- Plain CSS (no framework), matched against the live CRM's computed styles where researched
- FontAwesome (header/sidebar) + Google Material Symbols Outlined (list/detail actionbars)

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint       # oxlint
```

## Deploying

Deploy target is **Netlify**. `netlify.toml` at the project root sets:

- Build command: `npm run build`
- Publish directory: `dist`
- A catch-all SPA redirect (`/* → /index.html`, 200) — required because this is a client-side-routed app;
  without it, a hard refresh or direct link on any non-root route (e.g. `/sales/leads/lead-3`) 404s.

To deploy: connect this repository (root = `SangamCRMRedesign/`) to a new Netlify site — the build settings
in `netlify.toml` are picked up automatically, no manual configuration needed. For a one-off deploy without
connecting a repo, `netlify deploy --prod` (Netlify CLI) from this directory also works after `npm run build`.

## Project status

See `../RedesignSangam.md` for the full build log, stakeholder research, and open items. In short: header,
sidebar (7 of 8 planned groups), Dashboard, a shared list view, and a shared detail view are built and routed
for all currently-grouped modules; only Leads has a fully bespoke researched layout, every other module shares
a generic schema.
