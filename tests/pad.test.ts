import { DatabaseSync } from "node:sqlite";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { app } from "../src/app.ts";
import { pad_entity } from "../src/shared/pad/entity.ts";
import { fold_within_ms } from "../src/shared/pad/history.ts";

function open() {
  const database = new DatabaseSync(":memory:");
  app.open_store(database);
  return { database, calls: app.bind_methods(() => database, () => undefined) };
}

const summaries = (calls: ReturnType<typeof open>["calls"]) => calls.list_item_history("pad", "pad").map((version) => version.summary);

beforeEach(() => void vi.useFakeTimers({ now: new Date("2026-12-26T10:00:00Z") }));
afterEach(() => void vi.useRealTimers());

describe("the pad", () => {
  it("is empty with no row until the first save, so a new device has nothing to sync over a written pad", () => {
    const { database, calls } = open();
    expect(calls.get_pad()).toBe("");
    expect(database.prepare("SELECT count(*) AS count FROM pads").get()).toEqual({ count: 0 });
  });

  it("keeps the newest text in one row", () => {
    const { database, calls } = open();
    calls.save_pad("Milk");
    calls.save_pad("Milk and eggs");
    expect(calls.get_pad()).toBe("Milk and eggs");
    expect(database.prepare("SELECT count(*) AS count FROM pads").get()).toEqual({ count: 1 });
  });

  it("has the table its entity describes", () => {
    expect(pad_entity.schema_problems(open().database)).toEqual([]);
  });
});

describe("the history", () => {
  it("folds a run of typing into one version", () => {
    const { calls } = open();
    for (const text of ["a", "ab", "abc", "abcd"]) {
      calls.save_pad(text);
      vi.advanceTimersByTime(1000);
    }
    expect(summaries(calls)).toEqual(["abcd", "a"]);
  });

  it("starts a new version once the fold time has passed", () => {
    const { calls } = open();
    calls.save_pad("a");
    vi.advanceTimersByTime(60_000);
    calls.save_pad("ab");
    vi.advanceTimersByTime(60_000);
    calls.save_pad("abc");
    vi.advanceTimersByTime(fold_within_ms);
    calls.save_pad("abcd");
    expect(summaries(calls)).toEqual(["abcd", "abc", "a"]);
  });

  it("keeps text that was cleared or written over, and restores it", () => {
    const { calls } = open();
    calls.save_pad("a");
    vi.advanceTimersByTime(1000);
    calls.save_pad("a long note");
    vi.advanceTimersByTime(1000);
    calls.save_pad("");
    vi.advanceTimersByTime(1000);
    const [, lost] = calls.list_item_history("pad", "pad");
    expect(lost!.summary).toBe("a long note");
    calls.restore_item_version("pad", lost!.id);
    expect(calls.get_pad()).toBe("a long note");
  });
});

describe("the item calls", () => {
  it("finds the pad by its words and gives its text", async () => {
    const { calls } = open();
    calls.save_pad("Call the dentist");
    expect(await calls.search_items("DENTIST")).toMatchObject([{ id: "pad", link: "x-pad://pad/pad", snippet: "Call the dentist" }]);
    expect(await calls.search_items("plumber")).toEqual([]);
    expect(await calls.get_item_texts(["pad"])).toMatchObject([{ text: "Call the dentist", format: "markdown" }]);
  });
});
