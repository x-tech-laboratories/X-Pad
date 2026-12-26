# X-Pad

<a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/x-tech-laboratories/X-Pad"><img alt="Get it on Obtainium" src="https://x-tech-laboratories.github.io/obtainium.png" height="48"></a>

X-Pad: what it keeps, in one sentence. It runs in a browser against its own server, as a desktop app, and on Android, all syncing
through the server, on the [X-App](https://github.com/x-tech-laboratories/X-App) base app.

## Development

```
nix-shell nix/shell.nix   # or nix develop ./nix
npm install
npm run dev:server        # the server, against config.example.json
npm run dev:web           # the page, in a browser
npm run dev               # the desktop app
npm test
```

## License

GPL-3.0-or-later.
