# X-Pad

<a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/x-tech-laboratories/X-Pad"><img alt="Get it on Obtainium" src="https://x-tech-laboratories.github.io/obtainium.png" height="48"></a>

One scratchpad for tasks, notes and anything else, which saves itself as you type and is the same on every device. It
runs in a browser from its own server, as a desktop app and on Android, each keeping its own copy and syncing with the
others, on the [X-App](https://github.com/x-tech-laboratories/X-App) base app.

It is also the smallest complete X-app, kept as the example to read before writing another:

- `src/app.ts` describes the app, and each entry point beside it is one call into X-App.
- `src/shared/pad/` is the pad: its table (`entity.ts`), its calls (`store.ts`), its history (`history.ts`) and what other
  programs can read (`items.ts`).
- `src/web/pad/` is its page, and `use_autosave.ts` the saving.

## Development

```
nix-shell nix/shell.nix   # or nix develop ./nix
npm install
npm run dev:server        # the server, against config.example.json
npm run dev:web           # the page, in a browser
npm run dev               # the desktop app
npm run seed -- dev-data/server/pad.db   # an example pad
npm test
```

## License

GPL-3.0-or-later.
