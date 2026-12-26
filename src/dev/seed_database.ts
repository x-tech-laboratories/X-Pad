// Makes a development database with something on the pad, as npm run seed -- <file> [--reset].

import { run_seed } from "@x-tech-laboratories/x-app/app/seed";

import { app, type AppMethods } from "../app.ts";

export function seed(calls: Pick<AppMethods, "update_pad">): void {
  calls.update_pad({ text: "## Today\n\n- [x] Water the plants\n- [ ] Call the dentist\n\nThe spare key is with **Sam**." });
}

if (import.meta.main) run_seed(app, seed);
