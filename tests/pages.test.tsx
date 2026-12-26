// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { set_page_api } from "@x-tech-laboratories/x-app/app/web/page";
import type { PageApi } from "@x-tech-laboratories/x-app/app/protocol";

import { app } from "../src/app.ts";
import { pages } from "../src/web/pages.tsx";

it("opens on the pad, with its history beside it", () => {
  expect(pages.map((page) => page.id)).toEqual(["pad", "history"]);
});

it("says on the history page whose history it is", async () => {
  set_page_api({ host: "web", calls: { list_recent_changes: async () => [] } as unknown as PageApi["calls"], device: null, backups: null, on_change: () => () => undefined });
  render(pages.find((page) => page.id === "history")!.view([]));
  expect(await screen.findByText("What the pad said before.")).toBeTruthy();
});

it("offers the pad itself as its widget, on a sidebar, Glass and a phone's home screen", () => {
  expect(app.widgets).toEqual([expect.objectContaining({ id: "pad", places: ["sidebar", "glass", "home_screen"], shows: expect.objectContaining({ entity: expect.objectContaining({ name: "pad", text_field: "text" }) }) })]);
});
