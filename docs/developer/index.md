---
title: Developer guide
description: How X-Pad is put together, as the smallest complete X-app, and how to run it.
---

X-Pad is the smallest complete X-app, kept as the example to read before writing another. It has no code of its own, only
what it declares; [X-App](https://github.com/x-tech-laboratories/X-App) does the rest.

| File | What it declares |
| --- | --- |
| `src/app.ts` | The app: its name, ports, widgets and features |
| `src/shared/pad/schema.ts` | What it keeps, from which its table and migrations are made |
| `src/shared/pad/pad.ts` | The feature made of it, with its calls, history and search |
| `src/web/pages.tsx` | Its pages |
| `src/server`, `src/daemon`, `src/main`, `src/preload` | The entry points, each one call into X-App |

## Run it

```sh
nix-shell nix/shell.nix   # or nix develop ./nix
npm install
npm run dev:server        # the server, against config.example.json
npm run dev:web           # the page, in a browser
npm run dev               # the desktop app
npm test
```

After changing a field in `schema.ts`, `npm run db:generate` writes the migration.

## Sample data and screenshots

`npm run seed -- dev-data/server/pad.db` makes a pad with sample data. The pictures in these docs and in the README show
that data, are kept in `docs/public/assets/screenshots/`, and are taken again when the page they show changes. Leave out
anything of your own, such as a device's name in Settings.
