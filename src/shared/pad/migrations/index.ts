// Written by x-app-bundle-migrations from the migration folders beside it; run it again after drizzle-kit generate.

import type { DrizzleMigration } from "@x-tech-laboratories/x-app/drizzle";

export const migrations: DrizzleMigration[] = [
  {
    "name": "20261227010612_start",
    "statements": [
      "CREATE TABLE `pads` (\n\t`id` text PRIMARY KEY,\n\t`text` text DEFAULT '' NOT NULL\n);"
    ]
  }
];
