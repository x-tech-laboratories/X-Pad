---
title: User guide
description: Writing on the pad, getting back what it said before, and having it on every device.
---

## Write

Open X-Pad and write. It saves as you type; the word beside the title says when it has. The toolbar makes text bold,
italic, struck through or code, and adds headings, lists, tasks to tick off, quotes and code blocks. The text is kept as
Markdown, so it can be read by any other program.

A Markdown table that another program or device wrote, or a table pasted from a web page, shows as a table; with the
caret in it, the toolbar adds and removes rows and columns.

Words that cannot be saved, such as while the server is away or after you were signed out, stay in this browser and are
sent later. If the pad has changed meanwhile, a notice above it offers to read them, use them instead or throw them away.
They stay in that browser even after you sign out.

| Light | Dark |
| --- | --- |
| ![The pad in the light theme, with tasks, a shopping list and a quote](/assets/screenshots/pad.png) | ![The same pad in the dark theme](/assets/screenshots/dark.png) |

Each device, and each browser, chooses its own theme. The theme button at the foot of the sidebar steps through four choices,
and calls them **Light theme**, **Dark theme**, **Device theme** and **Synced theme**. The same four are under **Settings**,
**General**, as **Theme on this device**:

- **Light** or **Dark**: always that one, on this device only.
- **Follow device**: light or dark as the device itself is set.
- **Follow synced**: the theme your devices share, chosen under **Synced theme** just below. A new device starts on this.

To change the theme of all your devices at once, leave them on **Follow synced** and change **Synced theme** on any
of them.

On a computer, **Keyboard shortcuts** in the sidebar lists every shortcut, such as those for bold and headings. `?` opens
the same list, as does Ctrl+/ (Cmd+/ on a Mac), which also works while writing.

## Add to it from elsewhere

- **From another Android app**: select or open some text, choose **Share**, then X-Pad.
- **From another program or a web page**: a link such as `x-pad://pad/add?text=Buy%20milk` opens the installed app.

Either way X-Pad shows the text and asks first, and adds it to the end of the pad only once you choose **Add**.

## Get back what it said before

Every change is kept as a version, and typing in one go counts as one change. **History** lists them, and the clock
button on the pad opens the same list there. Versions can be compared, and any older one restored.

![The History page, listing the pad's creation and a later edit, each with its time and where it was made](/assets/screenshots/history.png)

## Have it on every device

- **Android**: get it with [Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/x-tech-laboratories/X-Pad),
  or take the APK from [Releases](https://github.com/x-tech-laboratories/X-Pad/releases). It asks to install the X-Tech
  Node runtime when it first opens, which keeps the pad in sync while the app is closed. The pad can also be put on the
  home screen as a widget: tick its tasks there, or tap its text to open the app.
- **Linux**: the AppImage or Flatpak from the same page, or the Nix flake. A right click on the app's icon in a launcher
  offers Pad and History. To have it ready in the tray after login, with no window open, turn on **Start in the tray**
  under **Settings**, **Desktop app**.
- **In a browser**: from an X-Pad server of your own.

<img src="/assets/screenshots/phone.png" alt="The pad filling a phone's screen, with its toolbar above the text" width="300">
<img src="/assets/screenshots/widget.png" alt="The pad as a widget on Android's home screen, with tick boxes for its tasks" width="300">

To link two devices, open **Settings**, then **Sync**, and choose **Link a device**. Each keeps the whole pad, so it can be
read and written with no connection. When two devices changed it at the same time, the later change wins and the other
stays in the history.

## Export, back up and extend

**Settings** has import and export as JSON and CSV, backups, and **Plugins**, which takes added ones, such as another
export format. A plugin runs with the same rights as the app, so add only ones you trust.
