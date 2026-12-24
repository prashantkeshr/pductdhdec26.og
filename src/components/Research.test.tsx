import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { researchAreas } from "@/lib/research";
import Research from "./Research";

const html = renderToStaticMarkup(<Research />);

describe("Research", () => {
  it("draws and names every area, with its related products linked", () => {
    expect(html.match(/<svg[^>]*role="img"/g)).toHaveLength(researchAreas.length + 1); // and peer-to-peer
    for (const area of researchAreas) {
      expect(html).toContain(area.title);
      for (const slug of area.related) expect(html).toMatch(new RegExp(`href="/products/${slug}/?"`));
    }
  });

  it("marks two or three parts of each drawing to move on a phone", () => {
    // The peer-to-peer drawing is still.
    const drawings = html.match(/<svg[^>]*role="img"[\s\S]*?<\/article>/g)!.filter((d) => d.includes("rw-"));
    expect(drawings).toHaveLength(researchAreas.length);
    for (const drawing of drawings) {
      const main = drawing.match(/\brw-key\b/g)?.length ?? 0;
      expect(main).toBeGreaterThanOrEqual(2);
      expect(main).toBeLessThanOrEqual(3);
    }
  });

  it("keeps the peer-to-peer card with its details", () => {
    expect(html).toContain("Peer-to-peer connection");
    expect(html).toContain("Inspect details");
    expect(html).toContain("Transport: WebRTC");
  });

  it("starts still", () => {
    expect(html).not.toContain("data-running");
  });
});
