// @vitest-environment jsdom
import { expect, it } from "vitest";

import { app } from "../src/app.ts";
import { pages } from "../src/web/pages.tsx";

it("opens on the pad, with its history beside it", () => {
  expect(pages.map((page) => page.id)).toEqual(["pad", "history"]);
});

it("offers the pad itself as its widget, on a sidebar, Glass and a phone's home screen", () => {
  expect(app.widgets).toEqual([expect.objectContaining({ id: "pad", places: ["sidebar", "glass", "home_screen"], shows: expect.objectContaining({ entity: expect.objectContaining({ name: "pad", text_field: "text" }) }) })]);
});
