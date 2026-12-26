// X-Pad as the base app runs it: its name, ports and files, and its features.

// ── Imports ──────────────────────────────────────────────────────────────────

import { define_app, type AppMethodsOf } from "@x-tech-laboratories/x-app/app/define";

import package_json from "../package.json" with { type: "json" };
import { pad_feature } from "./shared/pad/pad.ts";

// ── App ──────────────────────────────────────────────────────────────────────

export const app = define_app({
  id: "x-pad",
  name: "X-Pad",
  env_prefix: "X_PAD",
  version: package_json.version,
  summary: "Serves X-Pad as a web app and syncs its devices.",
  instructions: "X-Pad holds one scratchpad, a single Markdown text. Read it with get_pad; update_pad replaces all of it.",
  data_name: "pad",
  database_file: "pad.db",
  backup_prefix: "pad",
  ports: { server: 7830, peer: 27831 },
  server_example: "https://pad.example.org",
  link_scheme: "x-pad",
  // Its own daemon runs on the phone too, so the pad syncs and its widget stays current while the app is closed.
  phone: "daemon",
  local_mcp: { default_port: 3924 },
  // A pad may show pictures from other sites.
  security_headers: { content_security_policy: { "img-src": ["'self'", "data:", "blob:", "https:"] } },
  // Not marked safe for a lock screen, since a pad may hold anything.
  widgets: [{ id: "pad", name: "Pad", sizes: ["fill", "tall"], places: ["sidebar", "glass", "home_screen"], shows: { entity: pad_feature.entity, empty: "Write anything" } }],
  features: [pad_feature],
});

// Every call the page can make, as it makes them.
export type AppMethods = AppMethodsOf<typeof app>;
