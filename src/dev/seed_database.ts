// Makes a development database with something on the pad, as npm run seed -- <file> [--reset].

import { run_seed } from "@x-tech-laboratories/x-app/app/seed";

import { app, type AppMethods } from "../app.ts";

const morning = `## Today

- [ ] Water the plants
- [ ] Call the dentist about Thursday
- [ ] Return the library books

## Shopping

- Oat milk
- Coffee
- Lamp bulbs, the small screw kind

The spare key is with **Sam**.`;

// The day's later edit, so the pad's history holds more than one version.
export function seed(calls: Pick<AppMethods, "update_pad">): void {
  calls.update_pad({ text: morning });
  calls.update_pad({ text: `${morning.replace("[ ] Water", "[x] Water").replace("- Coffee\n", "")}\n\n> Idea: a shelf over the desk, 80 cm wide.` });
}

if (import.meta.main) run_seed(app, seed);
