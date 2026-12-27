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
| `app.json` | The app's names, ports and launcher actions for Nix, written by `npm run facts` |
| `package.json` | The scripts, the packages, and the least the tests may cover, `coverage_floor` |
| `resources/icon.svg` | The icon, which the page shows and the desktop and Android builds draw theirs from |
| `docs/` | These guides, with their pictures and the icon's copy for the website in `docs/public/` |
| `nix/flake.lock` | The versions the Nix packages are built with |

`.github/`, `.gitignore`, `.oxlintrc.json`, `AGENTS.md` with its link `CLAUDE.md`, `LICENSE`, `nix/flake.nix` and
`tsconfig.json` are [the files X-App writes](https://github.com/x-tech-laboratories/X-App/blob/main/docs/guides/manifest.md#the-files-x-app-writes).
After an update of X-App, `npx x-app files` writes them again; X-Pad's own lines go outside the parts marked as X-App's.
There is no server config, test config or test in the repository, since
[X-App does their work](https://github.com/x-tech-laboratories/X-App/blob/main/docs/guides/manifest.md#what-the-app-still-has).

## Run it

```sh
nix develop ./nix         # Node and the tools
npm install
npm run build             # the page and the server
npm run seed -- dev-data/server/pad.db            # an example pad
npm run hash-password -- dev-data/password.hash   # the password to sign in with
npm run dev:server        # the server, on that pad
npm run dev:web           # the page, in a browser
npm run dev               # the desktop app
npm test                  # X-App's checks of the app
```

The server keeps its database and backups in `dev-data/server/`, and does not start without the password's file.
`npx x-app config` prints the config it runs on.

After changing a record's fields in `src/app.ts`, `npm run db:generate` writes the migration; after changing a name or
port, `npm run facts` writes `app.json`.

## Sample data and screenshots

`npm run seed -- dev-data/server/pad.db` makes a pad with sample data. The pictures in these docs and in the README show
that data, are kept in `docs/public/assets/screenshots/`, and are taken again when the page they show changes. Leave out
anything of your own, such as a device's name in Settings.
