// The pad as a feature of the app: its record, its migrations and its names.

import { single_entity_feature } from "@x-tech-laboratories/x-app/app/single_entity";

import { migrations } from "./migrations/index.ts";
import { pad } from "./schema.ts";

export const pad_feature = single_entity_feature({
  ...pad,
  name: "pad",
  label: "Pad",
  text_field: "text",
  migrations: migrations.map((migration) => migration.statements),
  link_scheme: "x-pad",
});
