import { describe, expect, it } from "vitest";
import { products, type Product } from "./products";
import { HUB_SLUGS, embedUrl, getPlatforms, hubProducts, searchProducts, upcomingProducts } from "./select";

const bySlug = (slug: string): Product => {
  const found = products.find((p) => p.slug === slug);
  if (!found) throw new Error(`no product "${slug}"`);
  return found;
};

describe("hubProducts", () => {
  it("returns the hub products in hub order, Dhurta Search first", () => {
    expect(hubProducts().map((p) => p.slug)).toEqual([...HUB_SLUGS]);
    expect(HUB_SLUGS[0]).toBe("search");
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
    expect(searchProducts("PDF AND DOCX").map((p) => p.slug)).toEqual(["career-studio"]);
  });

  it("returns nothing when there is no match", () => {
    expect(searchProducts("zzzz")).toEqual([]);
  });
});

describe("getPlatforms", () => {
  it("claims no platform for a product without an address", () => {
    expect(getPlatforms(bySlug("books-cs"))).toEqual([]);
  });

  it("claims Web for a product with an address", () => {
    expect(getPlatforms(bySlug("suite"))).toEqual(["Web"]);
  });

  it("prefers platforms listed on the product", () => {
    expect(getPlatforms({ ...bySlug("suite"), platforms: ["Android"] })).toEqual(["Android"]);
  });
});

describe("embedUrl", () => {
  it("frames a web app", () => {
    expect(embedUrl(bySlug("search"))).toBe("https://search.dhurta.com/");
  });

  it.each(["black", "browser", "books-cs"])("frames nothing for %s", (slug) => {
    expect(embedUrl(bySlug(slug))).toBeNull();
  });
});

describe("upcomingProducts", () => {
  it("has nothing waiting now that Sketch is live", () => {
    expect(upcomingProducts()).toEqual([]);
  });

  it("returns only coming-soon products", () => {
    const soon: Product = { ...bySlug("suite"), status: "coming-soon" };
    expect(upcomingProducts([bySlug("veda"), soon])).toEqual([soon]);
  });
});

describe("product data", () => {
  it("has 22 products besides the book", () => {
    expect(products.filter((p) => p.category !== "books")).toHaveLength(22);
  });

  it.each([
    ["search", "platforms", "live", "https://search.dhurta.com/"],
    ["motorx", "platforms", "beta", "https://motorx.eport.live/"],
    ["panchang", "apps", "beta", "https://tithi.hle.co.in/"],
    ["eport", "platforms", "beta", "https://eport.live/"],
    ["black", "developer", "live", "https://apps.microsoft.com/detail/9N408TJZ6G49"],
    ["sketch", "apps", "live", "https://sketch.dhurta.com/"],
    ["host", "apps", "beta", "https://host.dhurta.com/"],
  ])("lists %s as %s, %s", (slug, category, status, url) => {
    expect(bySlug(slug!)).toMatchObject({ category, status, url });
  });

  it("names the platforms of Host and only Windows for the developer browser", () => {
    expect(getPlatforms(bySlug("host"))).toEqual(["Web", "Windows"]);
    expect(getPlatforms(bySlug("black"))).toEqual(["Windows"]);
  });

  it.each([
    ["senses", "senses.dhurta.org"],
    ["suite", "suite.dhurta.org"],
    ["telepathy", "telepathy.dhurta.com"],
    ["voltara", "voltara.dhurta.com"],
    ["kernal", "kernal.dhurta.org"],
    ["veda", "veda.dhurta.org"],
    ["sync", "sync.dhurta.com"],
    ["career-studio", "careerstudio.dhurta.org"],
    ["movi", "movi.guru"],
    ["personality", "personality.dhurta.org"],
    ["namebloom", "babybloom.hle.co.in"],
    ["sportiya", "sportiya.eport.live"],
    ["techpedia", "techpedia.live"],
    ["prayogika", "practiclelab.dhurta.org"],
    ["browser", "browser.dhurta.org"],
  ])("points %s at %s", (slug, host) => {
    expect(bySlug(slug).url).toBe(`https://${host}/`);
  });

  it("leaves the book without an address", () => {
    expect(bySlug("books-cs").url).toBeNull();
  });

  it("lists the browser's platforms", () => {
    expect(getPlatforms(bySlug("browser"))).toEqual(["Windows", "macOS", "Linux", "Android"]);
  });

  it("describes the book as its cover does", () => {
    expect(bySlug("books-cs").features).toEqual(["18 chapters in 6 parts", "18 Python labs", "90+ diagrams"]);
  });

  it.each(["sportiya", "techpedia", "browser"])("marks %s live", (slug) => {
    expect(bySlug(slug).status).toBe("live");
  });
});
