export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";

export function resolveTheme(stored: string | null, prefersLight: boolean): Theme {
  if (stored === "dark" || stored === "light") return stored;
  return prefersLight ? "light" : "dark";
}

/** Inline in <head> so the theme is set before first paint. Mirrors resolveTheme. */
export const THEME_SCRIPT = `(function(){var s=null;try{s=localStorage.getItem("${STORAGE_KEY}")}catch(e){}document.documentElement.dataset.theme=s==="dark"||s==="light"?s:matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"})()`;

/** `storage` is a getter because reading `localStorage` itself can throw. */
export function applyTheme(
  theme: Theme,
  root: { dataset: { theme?: string } },
  storage: () => Pick<Storage, "setItem">,
): void {
  root.dataset.theme = theme;
  try {
    storage().setItem(STORAGE_KEY, theme);
  } catch {
    // Storage blocked: the choice lasts for this page only.
  }
}
