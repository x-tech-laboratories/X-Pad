# Instructions for AI agents

X-Pad runs on the X-App base app: the whole of it is the `define_app` object in `src/app.ts`, and X-App makes its entry
points, pages and builds from that. It holds declarations only; anything it lacks belongs in X-App.

<!-- ── X-App's part, written by npx x-app files ── -->

## X-Tech standards

- Follow the [Application Standard](https://x-tech-laboratories.github.io/standards/application/) and the
  [Design Guidelines](https://x-tech-laboratories.github.io/standards/design/), whose source is `src/content/docs/standards/`
  in [x-tech-laboratories.github.io](https://github.com/x-tech-laboratories/x-tech-laboratories.github.io). Ask before
  changing either, since a change applies to every X-app.
- **Look in X-App before building anything.** Before adding a feature, widget, helper or style, search X-App for it: the
  module table in its [README](https://github.com/x-tech-laboratories/X-App#readme), its
  [guides](https://github.com/x-tech-laboratories/X-App/tree/main/docs/guides), its source, by what the thing does and
  not only by name, and [its decisions](https://github.com/x-tech-laboratories/X-App/blob/main/docs/decisions.md). Do the same in
  [Halon](https://github.com/x-tech-laboratories/Halon) for styling. Search `origin/main` after a `git fetch`, since a local
  checkout may be weeks behind.
  Use what is there; where it falls short, extend it there rather than writing a second one.
- **Take a library before writing your own.** Where neither has it, use a maintained third-party library or tool and add
  only the code needed to reach parity. Write from scratch only when nothing fits.
- **Keep it minimal.** Follow [Minimalism](https://x-tech-laboratories.github.io/standards/minimalism/): the smallest
  change that does the job, nothing added that the task does not need, and what can go is removed. Name the small part
  of the work that carries the goal, do that, and leave the rest out as fluff.
- **Say which kind of missing it is.** Report a gap as one of: not in X-App; in X-App but not connected to the app; or
  connected but broken. Name the file that shows it. "Missing" alone hides what is already built.
- **Land on `main`.** Push commits to `main` directly; there are no pull requests. CI runs once on the push, and a
  failed run is fixed in the next commit.
- **An app's code is only its own subject.** An app keeps its records, rules and outside services, declared through X-App.
  Anything another app could use, such as saving, syncing, history, forms, lists or a page's layout, goes into X-App, or
  Halon for styling, and the app then uses it. If that is out of reach, say so.

## Keeping up with X-App

- When X-Pad needs something newer from X-App, run `npx x-app-upgrade` and update in a commit of its own:
  fix what Breaking lists, stop using what Deprecated lists, and drop X-Pad's own workarounds for what
  Fixed lists.
- Run `npx x-app files` in that commit. It writes the files X-App keeps for the app, such as the workflows and the
  marked part of this file, which nobody changes by hand; the app's own lines go outside the marked parts.

<!-- ── The app's own instructions go below ── -->
