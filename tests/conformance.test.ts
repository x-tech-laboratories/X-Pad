import { describe, expect, it } from "vitest";

import { conformance_findings, item_findings, read_only_findings } from "@x-tech-laboratories/x-app/app/conformance";

import { app } from "../src/app.ts";
import { seed } from "../src/dev/seed_database.ts";

const seeded = { seed: (calls: object) => seed(calls as Parameters<typeof seed>[0]) };

describe("the Application Standard", () => {
  it("finds nothing in the app's description", () => {
    expect(conformance_findings(app)).toEqual([]);
  });

  it("changes nothing in a call named as a read", async () => {
    expect(await read_only_findings(app, seeded)).toEqual([]);
  });

  it("answers the item calls in the standard's shape", async () => {
    expect(await item_findings(app, seeded)).toEqual([]);
  });
});
