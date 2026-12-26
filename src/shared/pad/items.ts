// The calls every X-app answers about its items, for other apps and assistants. The pad is X-Pad's only item.

// ── Imports ──────────────────────────────────────────────────────────────────

import type { ApiSpec } from "@x-tech-laboratories/x-app/api_spec";
import { define_feature } from "@x-tech-laboratories/x-app/app/define";
import { history_item_changes, item_calls, type ItemFields } from "@x-tech-laboratories/x-app/items";
import type { SqlDatabase } from "@x-tech-laboratories/x-app/sql";

import { pad_id } from "./entity.ts";
import { pad_history, text_of } from "./history.ts";
import { get_pad } from "./store.ts";

// ── Answers ──────────────────────────────────────────────────────────────────

export const link_scheme = "x-pad";

const item_of = (text: string) => ({ title: "Pad", snippet: text });

const changed_at = (database: SqlDatabase): string | undefined => pad_history.read_versions(database, pad_id)[0]?.changed_at;

// The pad once something was written on it.
function pad_items(database: SqlDatabase): ItemFields[] {
  const changed = changed_at(database);
  return changed ? [{ id: pad_id, kind: "pad", changed_at: changed, ...item_of(get_pad(database)) }] : [];
}

const calls_on = (database: SqlDatabase) =>
  item_calls(
    {
      kinds: [{ kind: "pad", label: "Pad", has_text: true }],
      search: (query) => {
        const text = `pad\n${get_pad(database)}`.toLowerCase();
        return query.toLowerCase().split(/\s+/).every((word) => text.includes(word)) ? pad_items(database) : [];
      },
      get: (ids) => (ids.includes(pad_id) ? pad_items(database) : []),
      changes: (since, limit) => history_item_changes([{ kind: "pad", history: pad_history, item: (snapshot) => item_of(text_of(snapshot)) }], () => database)(since, limit),
      text: (ids) => {
        const changed = changed_at(database);
        return changed && ids.includes(pad_id) ? [{ id: pad_id, text: get_pad(database), format: "markdown" as const, changed_at: changed }] : [];
      },
    },
    { scheme: link_scheme },
  );

// ── Feature ──────────────────────────────────────────────────────────────────

const methods = {
  list_item_kinds: (database: SqlDatabase) => calls_on(database).methods.list_item_kinds(),
  search_items: (database: SqlDatabase, query: string, limit?: number) => calls_on(database).methods.search_items(query, limit),
  get_items: (database: SqlDatabase, ids: string[]) => calls_on(database).methods.get_items(ids),
  list_item_changes: (database: SqlDatabase, since?: string | null, limit?: number) => calls_on(database).methods.list_item_changes(since, limit),
  get_item_texts: (database: SqlDatabase, ids: string[]) => calls_on(database).methods.get_item_texts(ids),
};

// The spec is typed for the calls as a program makes them, without the database they take here.
const api = item_calls({ kinds: [], search: () => [], get: () => [], changes: () => [], text: () => [] }, { scheme: link_scheme }).api as unknown as ApiSpec<typeof methods>;

export const items_feature = define_feature({ id: "items", migrations: [], tables: [], methods, api });
