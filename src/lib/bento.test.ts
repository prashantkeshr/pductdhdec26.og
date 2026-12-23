import { describe, expect, it } from "vitest";
import { products } from "./products";
import { bentoTiles, cardIconId, LARGE_SLUGS, type BentoTile } from "./bento";

const apps = products.filter((p) => p.category !== "books");
const subsets = [apps, ...Array.from(new Set(apps.map((p) => p.category)), (c) => apps.filter((p) => p.category === c))];

/** Every row the grid would draw must be full, so no layout ever has a hole. */
function fills(tiles: BentoTile[], key: "lg" | "sm", columns: number) {
  let used = 0;
  for (const t of tiles) {
    used += t[key];
    expect(used).toBeLessThanOrEqual(columns);
    if (used === columns) used = 0;
  }
  expect(used).toBe(0);
}

describe("bentoTiles", () => {
  it("places every product once, for all products and each category", () => {
    for (const list of subsets) {
      expect(bentoTiles(list).map((t) => t.product.slug).sort()).toEqual(list.map((p) => p.slug).sort());
    }
  });

  it("leaves no holes at 12 columns or at 2 columns, whatever is filtered or however many there are", () => {
    for (const list of [...subsets, ...apps.map((_, i) => apps.slice(0, i))]) {
      fills(bentoTiles(list), "lg", 12);
      fills(bentoTiles(list), "sm", 2);
    }
  });

  it("marks only the chosen products as large and opens with one", () => {
    const tiles = bentoTiles(apps);
    expect(tiles.filter((t) => t.large).map((t) => t.product.slug).sort()).toEqual([...LARGE_SLUGS].sort());
    expect(tiles[0].large).toBe(true);
  });

  it("is asymmetric: large cards in a shared row are unequal", () => {
    const [a, b] = bentoTiles(apps);
    expect(a.lg).not.toBe(b.lg);
  });
});

describe("cardIconId", () => {
  it("differs between sets of cards, so only card and drawer share an icon", () => {
    expect(cardIconId("suite", 0)).toBe(cardIconId("suite", 0));
    expect(cardIconId("suite", 0)).not.toBe(cardIconId("suite", 1));
    expect(cardIconId("suite", 0)).not.toBe(cardIconId("sync", 0));
  });
});
