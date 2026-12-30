# X-Pad

[![Latest release](https://img.shields.io/github/v/release/x-tech-laboratories/X-Pad?style=for-the-badge&logo=github&label=Release)](https://github.com/x-tech-laboratories/X-Pad/releases/latest)
[![Download AppImage](https://img.shields.io/badge/Linux-AppImage-blue?style=for-the-badge&logo=appimage&logoColor=white)](https://github.com/x-tech-laboratories/X-Pad/releases/latest/download/x-pad-x86_64.AppImage)
[![Download Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flatpak&logoColor=white)](https://github.com/x-tech-laboratories/X-Pad/releases/latest/download/x-pad-x86_64.flatpak)
[![Download Android APK](https://img.shields.io/badge/Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/x-tech-laboratories/X-Pad/releases/latest/download/x-pad.apk)
[![Nix Flake](https://img.shields.io/badge/Nix-Flake-5277C3?style=for-the-badge&logo=nixos&logoColor=white)](nix/flake.nix)

<a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/x-tech-laboratories/X-Pad"><img alt="Get it on Obtainium" src="https://x-tech-laboratories.github.io/obtainium.png" height="48"></a>

One scratchpad for tasks, notes and anything else, which saves itself as you type and is the same on every device. It
runs in a browser from its own server, as a desktop app and on Android, each keeping its own copy and syncing with the
others, on the [X-App](https://github.com/x-tech-laboratories/X-App) base app.

![The pad with a list of today's tasks, a shopping list and a quoted idea, and a sidebar with Pad and History](docs/public/assets/screenshots/pad.png)

| | |
| --- | --- |
| ![The History page, listing the pad's versions with the time of each](docs/public/assets/screenshots/history.png) | ![The pad in the dark theme](docs/public/assets/screenshots/dark.png) |

The screenshots show the example pad from `npm run seed`. The [docs](docs/index.md) hold the user and developer guides.

## Install

- **Android**: with Obtainium above, or the APK from [Releases](https://github.com/x-tech-laboratories/X-Pad/releases).
  The pad is kept by a daemon that goes on running while the app is closed, on the X-Tech Node runtime, which the app
  offers to install when it first opens. The pad can also be put on the home screen as a widget, where its tasks are
  ticked off in place. Text shared from another app is added to its end, once you agree.
- **Linux**: the AppImage or Flatpak from the same page, or the flake's `desktop` package, or `wpe-node` for a Linux
  phone.
- **[X-DE](https://github.com/x-tech-laboratories/X-DE)**: the flake's `x-de` package, one for every processor, such as
  Google Glass's.
- **Server**: the flake's NixOS module, `services.x-pad`.

X-Pad sends no notifications of its own. Plugins added to it run with the same rights as the app, so add only ones you
trust.

## The example app

It is also the smallest complete X-app, kept as the example to read before writing another. It has no code of its own: the
whole app is one object in `src/app.ts`, which says its name and ports, what it keeps, its pages and its widget. X-App
makes everything else [from it](https://github.com/x-tech-laboratories/X-App/blob/main/docs/guides/manifest.md).

## Development

```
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

## License

GPL-3.0-or-later.
