import * as Dialog from "@radix-ui/react-dialog";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Results } from "./CommandMenu";

/** The markup of the element that starts with `marker`, found by counting nested divs. */
function element(html: string, marker: string): string {
  const start = html.lastIndexOf("<div", html.indexOf(marker));
  let depth = 0;
  for (const tag of html.slice(start).matchAll(/<div\b|<\/div>/g)) {
    depth += tag[0] === "</div>" ? -1 : 1;
    if (depth === 0) return html.slice(start, start + tag.index + tag[0].length);
  }
  throw new Error(`no element "${marker}"`);
}

describe("search results", () => {
  const html = renderToStaticMarkup(<Dialog.Root><Results onSelect={() => {}} /></Dialog.Root>);

  // cmdk turns every Enter inside it into "open the highlighted product".
  it("keeps the close button outside the command root, so Enter on it closes", () => {
    expect(html).toContain('aria-label="Close search"');
    expect(element(html, "cmdk-root")).toContain("cmdk-input");
    expect(element(html, "cmdk-root")).not.toContain("<button");
  });
});
