// X-Pad as the base app runs it: its name, ports and files, and its features.

// ── Imports ──────────────────────────────────────────────────────────────────

import { define_app, type AppMethodsOf } from "@x-tech-laboratories/x-app/app/define";

import package_json from "../package.json" with { type: "json" };
import { notes_feature } from "./shared/notes/store.ts";

// ── App ──────────────────────────────────────────────────────────────────────

export const app = define_app({
  id: "x-pad",
  name: "X-Pad",
  env_prefix: "X_PAD",
  version: package_json.version,
  summary: "Serves X-Pad as a web app and syncs its devices.",
  instructions: "X-Pad holds notes. Start with list_notes.",
  data_name: "notes",
  database_file: "pad.db",
  backup_prefix: "pad",
  ports: { server: 7830, peer: 27831 },
  server_example: "https://pad.example.org",
  features: [notes_feature],
});

// Every call the page can make, as it makes them.
export type AppMethods = AppMethodsOf<typeof app>;
