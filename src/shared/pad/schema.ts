// The pad's record: one Markdown text, from which X-App makes its table, calls, history and what other programs read.

import { drizzle_table } from "@x-tech-laboratories/x-app/entity_drizzle";

export const pad = {
  table: "pads",
  fields: { text: { type: "markdown", hint: "What is written on the pad, as Markdown." } },
} as const;

// The table drizzle-kit writes the migrations from; `npm run db:generate` after a change to the fields above.
export const pads = drizzle_table(pad);
