// The pad's table and its two calls: read the text, and save it whole.

// ── Imports ──────────────────────────────────────────────────────────────────

import { define_feature } from "@x-tech-laboratories/x-app/app/define";
import { drizzle_of, eq } from "@x-tech-laboratories/x-app/drizzle";
import { drizzle_table } from "@x-tech-laboratories/x-app/entity_drizzle";
import type { SqlDatabase } from "@x-tech-laboratories/x-app/sql";

import { pad_entity, pad_id } from "./entity.ts";

// ── Calls ────────────────────────────────────────────────────────────────────

const pads = drizzle_table(pad_entity);

// The row is made by the first save, not on opening, so a new device's empty pad never syncs over a written one.
export function get_pad(database: SqlDatabase): string {
  return drizzle_of(database).select().from(pads).where(eq(pads.id, pad_id)).get()?.text ?? "";
}

export function save_pad(database: SqlDatabase, text: string): void {
  if (typeof text !== "string") throw new Error("The pad's text must be text.");
  drizzle_of(database).insert(pads).values({ id: pad_id, text }).onConflictDoUpdate({ target: pads.id, set: { text } }).run();
}

// ── Feature ──────────────────────────────────────────────────────────────────

export const pad_feature = define_feature({
  id: "pad",
  // Each step runs once, in order; a released step is never edited, only followed by a new one.
  migrations: ["CREATE TABLE pads (id TEXT PRIMARY KEY, text TEXT NOT NULL DEFAULT '')"],
  tables: [pad_entity.synced_table],
  methods: { get_pad, save_pad },
  api: {
    get_pad: { description: "The pad's text, as Markdown; empty when nothing is written.", params: [] },
    save_pad: {
      description: "Replaces the pad's whole text. To add to it, read it with get_pad and save it with the addition. The text before stays in the history.",
      params: [{ name: "text", schema: { type: "string", description: "The pad's new text, as Markdown." } }],
    },
  },
});
