"use client";

import { useEffect, useLayoutEffect, useReducer, useRef, useState, type ReactNode } from "react";
import { overlayReducer, type Overlay } from "@/lib/overlay";
import { products } from "@/lib/products";
import AppDetailDrawer from "./AppDetailDrawer";
import CommandMenu from "./CommandMenu";
import FloatingDock from "./FloatingDock";

export interface Openers {
  openSearch: () => void;
  openDetail: (slug: string) => void;
  /** Same, but the icon travels from the card into the drawer. */
  openFromCard: (slug: string, iconLayoutId: string) => void;
}

/** Owns which overlay is open over a page, and returns focus when the last one closes. */
export default function Showcase({ children, dock }: {
  children: (openers: Openers) => ReactNode;
  /** Shows the product dock, for the page that has the product cards. */
  dock?: boolean;
}) {
  const [overlay, dispatch] = useReducer(overlayReducer, null);
  /** The card icon the drawer was opened from, if it was opened from a card. */
  const [cardIcon, setCardIcon] = useState<{ slug: string; layoutId: string } | null>(null);
  const current = useRef<Overlay>(null);
  /** What had focus before the first overlay opened; kept while one overlay replaces another. */
  const opener = useRef<HTMLElement | null>(null);
  /** Set until focus is back. Reopening during a fade-out must not take the fading dialog as opener. */
  const owesFocus = useRef(false);

  useLayoutEffect(() => { current.current = overlay; }, [overlay]);

  const remember = () => {
    if (owesFocus.current) return;
    owesFocus.current = true;
    opener.current = document.activeElement as HTMLElement | null;
  };
  const open = (slug: string, iconLayoutId?: string) => {
    remember();
    setCardIcon(iconLayoutId ? { slug, layoutId: iconLayoutId } : null);
    dispatch({ type: "openDetail", slug });
  };
  const restoreFocus = (e: Event) => {
    e.preventDefault();
    if (current.current) return;
    owesFocus.current = false;
    opener.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      e.preventDefault();
      if (e.repeat) return;
      remember();
      dispatch({ type: "toggleSearch" });
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const product = overlay?.kind === "detail" ? products.find((p) => p.slug === overlay.slug) : undefined;

  return (
    <>
      {children({
        openSearch: () => { remember(); dispatch({ type: "openSearch" }); },
        openDetail: (slug) => open(slug),
        openFromCard: open,
      })}
      {dock && <FloatingDock onSelect={(slug) => open(slug)} onSearch={() => { remember(); dispatch({ type: "openSearch" }); }} />}
      <AppDetailDrawer
        item={product ? { product, iconLayoutId: cardIcon?.slug === product.slug ? cardIcon.layoutId : undefined } : null}
        onClose={() => dispatch({ type: "close", kind: "detail" })}
        onCloseAutoFocus={restoreFocus}
      />
      <CommandMenu
        open={overlay?.kind === "search"}
        onClose={() => dispatch({ type: "close", kind: "search" })}
        onSelect={(slug) => open(slug)}
        onCloseAutoFocus={restoreFocus}
      />
    </>
  );
}
