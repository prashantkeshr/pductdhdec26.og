import { describe, expect, it } from "vitest";
import { overlayReducer, type Overlay } from "./overlay";

const search: Overlay = { kind: "search" };
const detail: Overlay = { kind: "detail", slug: "suite" };

describe("overlayReducer", () => {
  it("opens the details of a product, replacing search", () => {
    expect(overlayReducer(search, { type: "openDetail", slug: "suite" })).toEqual(detail);
  });

  it("ignores a product that does not exist", () => {
    expect(overlayReducer(search, { type: "openDetail", slug: "nope" })).toBe(search);
  });

  it("opens search from nothing and in place of a drawer", () => {
    expect(overlayReducer(null, { type: "openSearch" })).toEqual(search);
    expect(overlayReducer(detail, { type: "openSearch" })).toEqual(search);
  });

  it("toggles search from the keyboard, replacing a drawer", () => {
    expect(overlayReducer(null, { type: "toggleSearch" })).toEqual(search);
    expect(overlayReducer(detail, { type: "toggleSearch" })).toEqual(search);
    expect(overlayReducer(search, { type: "toggleSearch" })).toBeNull();
  });

  it("closes only the overlay that asked to close", () => {
    expect(overlayReducer(detail, { type: "close", kind: "detail" })).toBeNull();
    expect(overlayReducer(search, { type: "close", kind: "search" })).toBeNull();
    // A drawer that is still fading out must not close the search that replaced it.
    expect(overlayReducer(search, { type: "close", kind: "detail" })).toBe(search);
  });
});
