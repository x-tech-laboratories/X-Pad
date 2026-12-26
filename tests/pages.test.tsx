// @vitest-environment jsdom
import { expect, it } from "vitest";

import { app } from "../src/app.ts";
import { pages, widget_views } from "../src/web/pages.tsx";

it("opens on the pad, with its history beside it", () => {
  expect(pages.map((page) => page.id)).toEqual(["pad", "history"]);
});

it("draws every widget the app offers", () => {
  expect(Object.keys(widget_views)).toEqual(app.widgets?.map((widget) => widget.id));
});
