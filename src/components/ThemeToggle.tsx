"use client";

import { Moon, Sun } from "lucide-react";
import { applyTheme } from "@/lib/theme";

// The icon is chosen in CSS from data-theme, so there is no state to hydrate.
export function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      onClick={() => {
        const root = document.documentElement;
        applyTheme(root.dataset.theme === "light" ? "dark" : "light", root, () => localStorage);
      }}
      className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-sm bg-surface-high border border-outline-variant text-on-surface hover:border-secondary cursor-pointer"
    >
      <Sun size={16} aria-hidden="true" className="light:hidden" />
      <Moon size={16} aria-hidden="true" className="hidden light:block" />
    </button>
  );
}
