import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import { getDemo } from "./index";

const WITH_DEMO = ["suite", "telepathy", "voltara", "kernal", "sync", "career-studio"];
const html = (slug: string) => renderToStaticMarkup(<>{getDemo(products.find((p) => p.slug === slug)!)}</>);
const UNCONFIRMED = /end-to-end|encrypt|zero servers|no servers|local storage|locally processed|offline mode|export json|[\p{Emoji_Presentation}]/iu;

describe("getDemo", () => {
  // Host's encryption is confirmed in its code (AES-GCM on both ends); no other product's is.
  it.each(products.map((p) => p.slug).filter((slug) => slug !== "host"))("%s renders without unconfirmed claims or emoji", (slug) => {
    expect(html(slug)).not.toMatch(UNCONFIRMED);
  });

  it.each(WITH_DEMO)("%s demo is labelled as sample data", (slug) => {
    expect(html(slug)).toContain("Preview · sample data");
  });

  it.each(products.filter((p) => !WITH_DEMO.includes(p.slug)))("$slug shows a line illustration of its real copy", (p) => {
    const out = html(p.slug);
    expect(out).toContain("line-illustration");
    expect(out).not.toContain("sample data");
    for (const f of p.features) expect(out).toContain(renderToStaticMarkup(<>{f}</>));
  });

  it("voltara lists only games its description names", () => {
    const { description } = products.find((p) => p.slug === "voltara")!;
    const games = [...html("voltara").matchAll(/data-game="([^"]+)"/g)].map((m) => m[1]);
    expect(games.length).toBeGreaterThan(0);
    for (const g of games) expect(description.toLowerCase()).toContain(g.toLowerCase());
  });
});
