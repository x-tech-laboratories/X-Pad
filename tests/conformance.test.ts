import { expect, it } from "vitest";

import { manifest_findings } from "@x-tech-laboratories/x-app/app/manifest_checks";

import app from "../src/app.ts";

it("follows the Application Standard", async () => {
  expect(await manifest_findings(app)).toEqual([]);
});
