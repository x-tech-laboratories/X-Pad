// The pad's history: what it said before, restorable. It is also what keeps the older text when two devices write while
// apart, since sync keeps only the newest.

// ── Imports ──────────────────────────────────────────────────────────────────

import type { KeptHistory } from "@x-tech-laboratories/x-app/app/define";
import { item_history_feature, type Snapshot } from "@x-tech-laboratories/x-app/app/item_history";
import { clip_snippet } from "@x-tech-laboratories/x-app/items";
import type { SqlDatabase } from "@x-tech-laboratories/x-app/sql";

import { pad_entity, pad_id } from "./entity.ts";

// ── Versions ─────────────────────────────────────────────────────────────────

const { table } = pad_entity;
export const text_of = (snapshot: Snapshot): string => String(snapshot[table]?.[0]?.text ?? "");

const kept = item_history_feature([
  {
    kind: "pad",
    label: "Pad",
    item_table: table,
    levels: [{ table, column: "id" }],
    watches: [{ table, item_columns: ["id"] }],
    name_of: () => "Pad",
    summary: (snapshot) => clip_snippet(text_of(snapshot), 80) || "Empty",
  },
]);

export const pad_history = kept.histories[0]!;

// ── Folding ──────────────────────────────────────────────────────────────────

// Autosave writes every time typing pauses, so text that only grows adds one version in this long.
export const fold_within_ms = 5 * 60 * 1000;

// Drops this device's newest version when the save being recorded only adds to it, soon after the version before it.
// Text that got shorter always keeps what it was.
function fold_newest(database: SqlDatabase, text: string): void {
  const [newest, before] = pad_history.read_versions(database, pad_id);
  if (!newest || !before || newest.kind !== "edited" || newest.origin !== "here") return;
  const is_recent = Date.now() - Date.parse(before.changed_at) < fold_within_ms;
  const only_grew = text !== text_of(newest.snapshot) && text.startsWith(text_of(newest.snapshot));
  // X-App's history has no call that drops one version.
  if (is_recent && only_grew) database.prepare(`DELETE FROM ${pad_history.synced_table.name} WHERE uid = ?`).run(newest.id);
}

const folded_history: KeptHistory = {
  ...pad_history,
  record: (database) => {
    const row = database.prepare(`SELECT text FROM ${table} WHERE id = ?`).get(pad_id) as { text: string } | undefined;
    if (row) fold_newest(database, row.text);
    pad_history.record(database);
  },
};

export const history_feature = { ...kept, histories: [folded_history] };
