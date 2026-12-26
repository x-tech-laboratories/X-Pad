import { DatabaseSync } from "node:sqlite";

import { describe, expect, it } from "vitest";

import { app } from "../src/app.ts";
import { pad_feature } from "../src/shared/pad/pad.ts";

describe("the pad", () => {
  it("has the table it describes, and keeps what is written", () => {
    const database = new DatabaseSync(":memory:");
    app.open_store(database);
    const calls = app.bind_methods(() => database, () => undefined);

    calls.update_pad({ text: "Milk" });

    expect(pad_feature.schema_problems(database)).toEqual([]);
    expect(calls.get_pad().text).toBe("Milk");
  });
});
