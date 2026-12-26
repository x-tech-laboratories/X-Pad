// The pad described as data, from which X-App makes its table, its sync and its queries.

import { define_entity } from "@x-tech-laboratories/x-app/entity";

// There is one pad, and every device gives it the same id, so sync sees one row.
export const pad_id = "pad";

export const pad_entity = define_entity({
  name: "pad",
  plural: "pads",
  label: "Pad",
  table: "pads",
  fields: { text: { type: "markdown", hint: "What is written on the pad, as Markdown." } },
  add_with: [],
  order: "id",
  // The pad is read and saved whole, by the calls in store.ts.
  calls: [],
});
