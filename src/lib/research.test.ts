import { describe, expect, it } from "vitest";
import { products } from "./products";
import { researchAreas } from "./research";

const copy = researchAreas.flatMap((a) => [a.title, a.body, ...(a.advice ?? [])]);

describe("research areas", () => {
  it("are the six areas of focus", () => {
    expect(researchAreas.map((a) => a.id)).toEqual(
      ["privacy", "security", "wireless", "automation", "robotics-ai", "space"],
    );
  });

  it("relate only to products that exist", () => {
    const slugs = new Set(products.map((p) => p.slug));
    for (const slug of researchAreas.flatMap((a) => a.related)) expect(slugs).toContain(slug);
  });

  it("claim no figures", () => {
    const figure = /\d[\d.,]*\s*(%|x\b|[kmgt]?b(ps|\/s)?\b|[kmg]?hz\b|[kcm]?m\b|km\b|miles?\b|ms\b|s\b|seconds?\b|years?\b|users?\b)/i;
    expect("up to 10 Gbps over 5 km").toMatch(figure);
    for (const text of copy) expect(text).not.toMatch(figure);
  });
});
