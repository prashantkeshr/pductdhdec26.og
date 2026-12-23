import { products } from "./products";

/** What is open over the page. There is never more than one. */
export type Overlay = null | { kind: "search" } | { kind: "detail"; slug: string };

export type OverlayAction =
  | { type: "openSearch" }
  /** Cmd/Ctrl+K. */
  | { type: "toggleSearch" }
  | { type: "openDetail"; slug: string }
  /** Names who is closing, so a replaced overlay cannot close its successor. */
  | { type: "close"; kind: "search" | "detail" };

export function overlayReducer(state: Overlay, action: OverlayAction): Overlay {
  switch (action.type) {
    case "openSearch":
      return { kind: "search" };
    case "toggleSearch":
      return state?.kind === "search" ? null : { kind: "search" };
    case "openDetail":
      return products.some((p) => p.slug === action.slug) ? { kind: "detail", slug: action.slug } : state;
    case "close":
      return state?.kind === action.kind ? null : state;
  }
}
