import { describe, expect, it } from "vitest";
import { festivalFor } from "./festival";

const on = (month: number, day: number, query = "") => festivalFor(new Date(2027, month - 1, day, 12), query)?.id ?? null;

describe("festivalFor", () => {
  it("decorates for Christmas from 15 to 26 December", () => {
    expect([on(12, 14), on(12, 15), on(12, 26)]).toEqual([null, "christmas", "christmas"]);
  });

  it("then for the New Year, until 2 January", () => {
    expect([on(12, 27), on(12, 31), on(1, 2), on(1, 3)]).toEqual(["newyear", "newyear", "newyear", null]);
  });

  it("can be previewed or switched off from the address", () => {
    expect([on(6, 1, "?festival=christmas"), on(12, 24, "?festival=none"), on(6, 1, "?festival=nothing")]).toEqual(["christmas", null, null]);
  });
});
