---
title: Developer guide
description: How X-Pad is put together, as the smallest complete X-app, and how to run it.
---

X-Pad is the smallest complete X-app, kept as the example to read before writing another. It has no code of its own: the
whole app is one object in `src/app.ts`, and [X-App](https://github.com/x-tech-laboratories/X-App) makes the tables, calls,
sync, pages and every program [from it](https://github.com/x-tech-laboratories/X-App/blob/main/docs/guides/manifest.md).

| Path | What it holds |
| --- | --- |
| `src/app.ts` | The app: its name, ports, records, pages, widget and sample data |
| `migrations/` | What `npm run db:generate` wrote for each change to the records |
| `app.json` | The app's names and ports for Nix, written by `npm run facts` |

## Run it

```sh
nix-shell nix/shell.nix   # or nix develop ./nix
npm install
npm run dev:server        # the server, against config.example.json
npm run dev:web           # the page, in a browser
npm run dev               # the desktop app
npm test
```

After changing a record's fields in `src/app.ts`, `npm run db:generate` writes the migration; after changing a name or
port, `npm run facts` writes `app.json`.

## Sample data and screenshots

`npm run seed -- dev-data/server/pad.db` makes a pad with sample data. The pictures in these docs and in the README show
that data, are kept in `docs/public/assets/screenshots/`, and are taken again when the page they show changes. Leave out
anything of your own, such as a device's name in Settings.
