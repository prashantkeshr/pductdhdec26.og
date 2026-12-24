import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import { SCREENS } from "@/lib/screens";
import HeroDevices from "./HeroDevices";

const file = (path: string) => join(process.cwd(), "public", path);
const html = renderToStaticMarkup(<HeroDevices />);

describe("SCREENS", () => {
  it("has a desktop and a mobile file for each entry, each under 80 KB", () => {
    for (const s of SCREENS) {
      for (const path of [s.desktop, s.mobile]) {
        expect(existsSync(file(path)), path).toBe(true);
        expect(statSync(file(path)).size, path).toBeLessThan(80_000);
      }
    }
  });

  it("only names products", () => {
    const slugs = products.map((p) => p.slug);
    for (const s of SCREENS) expect(slugs).toContain(s.slug);
  });
});

describe("HeroDevices", () => {
  it("sends the first screen, with alt text, and no other", () => {
    const [first, ...rest] = SCREENS;
    expect(html).toContain(`alt="${first.name} on a computer"`);
    expect(html).toContain(`alt="${first.name} on a phone"`);
    expect(html).toContain(`src="${first.desktop}"`);
    expect(html).toContain(`src="${first.mobile}"`);
    for (const s of rest) expect(html).not.toContain(s.desktop);
  });

  it("offers every screen by name, and a pause control", () => {
    for (const s of SCREENS) expect(html).toContain(`aria-label="Show ${s.name}"`);
    expect(html).toContain('aria-label="Pause the slideshow"');
  });
});
