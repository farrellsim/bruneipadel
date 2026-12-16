import { describe, expect, it } from "vitest";
import { indexingAllowed } from "./indexing";

describe("indexingAllowed", () => {
  it("is off when the variable is missing", () => {
    expect(indexingAllowed({})).toBe(false);
  });

  it("is off for anything but the exact word true", () => {
    expect(indexingAllowed({ ALLOW_INDEXING: "false" })).toBe(false);
    expect(indexingAllowed({ ALLOW_INDEXING: "1" })).toBe(false);
    expect(indexingAllowed({ ALLOW_INDEXING: "TRUE" })).toBe(false);
  });

  it("is on only for true", () => {
    expect(indexingAllowed({ ALLOW_INDEXING: "true" })).toBe(true);
  });
});
