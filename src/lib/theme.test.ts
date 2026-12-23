import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { applyTheme, resolveTheme, THEME_SCRIPT } from "./theme";

describe("resolveTheme", () => {
  it("follows the system when nothing is stored", () => {
    expect(resolveTheme(null, true)).toBe("light");
    expect(resolveTheme(null, false)).toBe("dark");
  });
  it("prefers the stored choice over the system", () => {
    expect(resolveTheme("dark", true)).toBe("dark");
    expect(resolveTheme("light", false)).toBe("light");
  });
  it("ignores a junk stored value", () => {
    expect(resolveTheme("junk", true)).toBe("light");
  });
});

/** Runs the pre-paint script against a fake browser and returns the theme it set. */
function runScript(stored: string | null | "blocked", prefersLight: boolean) {
  const dataset: { theme?: string } = {};
  const context = {
    document: { documentElement: { dataset } },
    matchMedia: () => ({ matches: prefersLight }),
  };
  Object.defineProperty(context, "localStorage", {
    get() {
      if (stored === "blocked") throw new Error("SecurityError");
      return { getItem: () => stored };
    },
  });
  runInNewContext(THEME_SCRIPT, context);
  return dataset.theme;
}

describe("THEME_SCRIPT", () => {
  it("sets the stored choice before paint", () => {
    expect(runScript("light", false)).toBe("light");
    expect(runScript("dark", true)).toBe("dark");
  });
  it("follows the system for a missing or junk value", () => {
    expect(runScript(null, true)).toBe("light");
    expect(runScript("junk", false)).toBe("dark");
  });
  it("still follows the system when storage is blocked", () => {
    expect(runScript("blocked", true)).toBe("light");
    expect(runScript("blocked", false)).toBe("dark");
  });
});

describe("applyTheme", () => {
  it("sets the theme and remembers it", () => {
    const root = { dataset: {} as { theme?: string } };
    const saved: Record<string, string> = {};
    applyTheme("light", root, () => ({ setItem: (k, v) => void (saved[k] = v) }));
    expect(root.dataset.theme).toBe("light");
    expect(saved).toEqual({ theme: "light" });
  });
  it("still sets the theme when storage is blocked", () => {
    const root = { dataset: {} as { theme?: string } };
    expect(() =>
      applyTheme("light", root, () => {
        throw new Error("SecurityError");
      }),
    ).not.toThrow();
    expect(root.dataset.theme).toBe("light");
  });
});
