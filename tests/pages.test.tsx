// @vitest-environment jsdom
import { expect, it } from "vitest";

import { pages } from "../src/web/pages.tsx";

it("opens on the pad, with its history beside it", () => {
  expect(pages.map((page) => page.id)).toEqual(["pad", "history"]);
});
