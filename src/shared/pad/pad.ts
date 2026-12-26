// The pad: one Markdown text, from which X-App makes its table, calls, history and what other programs read.

import { single_entity_feature } from "@x-tech-laboratories/x-app/app/single_entity";

export const pad_feature = single_entity_feature({
  name: "pad",
  label: "Pad",
  table: "pads",
  fields: { text: { type: "markdown", hint: "What is written on the pad, as Markdown." } },
  text_field: "text",
  // Each step runs once, in order; a released step is never edited, only followed by a new one.
  migrations: ["CREATE TABLE pads (id TEXT PRIMARY KEY, text TEXT NOT NULL DEFAULT '')"],
  link_scheme: "x-pad",
});
