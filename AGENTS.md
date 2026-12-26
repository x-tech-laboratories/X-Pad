# Instructions for AI agents

X-Pad runs on the X-App base app: `src/app.ts` describes it with `define_app`, and each entry point is one call
into X-App. Its own code is its features (`src/shared/<feature>/`) and pages (`src/web/`).

## X-Tech standards

- Follow the [Application Standard](https://x-tech-laboratories.github.io/standards/application/) and the
  [Design Guidelines](https://x-tech-laboratories.github.io/standards/design/), whose source is `src/content/docs/standards/`
  in [x-tech-laboratories.github.io](https://github.com/x-tech-laboratories/x-tech-laboratories.github.io). Ask before
  changing either, since a change applies to every X-app.
- Use [X-App](https://github.com/x-tech-laboratories/X-App) and [Halon](https://github.com/x-tech-laboratories/Halon)
  before writing your own code: check the module table in the X-App README first.
- A feature another app could use belongs in X-App, or Halon for styling, with tests and a README row. A change the
  base needs goes into X-App, never into a copy here.

## Keeping up with X-App

- Before other work, run `npx x-app-upgrade`. When X-App has moved on, update first, in a pull request of its own:
  move to the latest X-App, fix what Breaking lists, stop using what Deprecated lists, adopt what Added lists wherever
  X-Pad could use it, and drop X-Pad's own workarounds for what Fixed lists.
- The weekly "Update to X-App" issue holds the same list; the update closes it.
