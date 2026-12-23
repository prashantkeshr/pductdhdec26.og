import { describe, expect, it } from "vitest";
import { detailTabs } from "./detail";
import { products } from "./products";

const suite = products.find((p) => p.slug === "suite")!;

describe("detailTabs", () => {
  it("has no tabs for a product with no workflow or architecture text", () => {
    expect(detailTabs(suite)).toEqual([]);
    expect(detailTabs({ ...suite, workflows: [], architecture: [] })).toEqual([]);
  });

  it("has a tab only for each field with content", () => {
    expect(detailTabs({ ...suite, architecture: ["One"] })).toEqual([
      { id: "architecture", label: "Architecture", items: ["One"] },
    ]);
    expect(detailTabs({ ...suite, workflows: ["A"], architecture: ["B"] }).map((t) => t.id)).toEqual(["workflows", "architecture"]);
  });
});
