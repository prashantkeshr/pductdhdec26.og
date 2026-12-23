import { describe, expect, it } from "vitest";
import { products, type Product } from "./products";
import { HUB_SLUGS, getPlatforms, hubProducts, searchProducts } from "./select";

const bySlug = (slug: string): Product => {
  const found = products.find((p) => p.slug === slug);
  if (!found) throw new Error(`no product "${slug}"`);
  return found;
};

describe("hubProducts", () => {
  it("returns the eight hub products in hub order", () => {
    expect(hubProducts().map((p) => p.slug)).toEqual([...HUB_SLUGS]);
  });
});

describe("searchProducts", () => {
  it("returns every product for a blank query", () => {
    expect(searchProducts("  ")).toHaveLength(products.length);
  });

  it("does not search tech", () => {
    expect(searchProducts("WEBRTC").length).toBe(0);
  });

  it("matches tags", () => {
    expect(searchProducts("P2P").map((p) => p.slug)).toContain("sync");
  });

  it("matches name, tagline and features in any case, ignoring outer spaces", () => {
    expect(searchProducts("  vOlTaRa ").map((p) => p.slug)).toEqual(["voltara"]);
    expect(searchProducts("no middleman").map((p) => p.slug)).toEqual(["sync"]);
    expect(searchProducts("PDF AND JSON").map((p) => p.slug)).toEqual(["career-studio"]);
  });

  it("returns nothing when there is no match", () => {
    expect(searchProducts("zzzz")).toEqual([]);
  });
});

describe("getPlatforms", () => {
  it("claims no platform for a product without an address", () => {
    expect(getPlatforms(bySlug("movi"))).toEqual([]);
  });

  it("claims Web for a product with an address", () => {
    expect(getPlatforms(bySlug("suite"))).toEqual(["Web"]);
  });

  it("prefers platforms listed on the product", () => {
    expect(getPlatforms({ ...bySlug("suite"), platforms: ["Android"] })).toEqual(["Android"]);
  });
});

describe("product data", () => {
  it("points Veda at its own domain", () => {
    expect(bySlug("veda").url).toBe("https://veda.dhurta.org/");
  });
});
