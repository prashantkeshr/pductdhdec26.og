"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { beltPlace } from "@/lib/belt";
import { opensOnClick } from "@/lib/hub";
import { CATEGORY_LABELS, products, STATUS_DOT, STATUS_LABEL, type Product } from "@/lib/products";
import { useReducedMotion } from "@/lib/reducedMotion";
import AppIcon from "./AppIcon";
import { Lights } from "./Festive";

/** Pixels per second. */
const SPEED = 36;
const CARD_WIDTH = 288;

export function BeltCard({ product, onOpen }: { product: Product; onOpen(): void }) {
  return (
    <div className="belt-card flex flex-col gap-3 rounded-2xl border border-outline-variant bg-surface-high p-4 text-left">
      <div className="flex items-center gap-3">
        <AppIcon product={product} size={44} />
        <div className="min-w-0">
          <p className="font-body text-label-lg font-semibold text-on-surface">{product.name}</p>
          <p className="flex flex-wrap items-center gap-x-2 font-mono text-mono-sm text-on-surface-variant">
            {CATEGORY_LABELS[product.category]}
            <span className="flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[product.status]}`} />
              {STATUS_LABEL[product.status]}
            </span>
          </p>
        </div>
      </div>
      <p className="text-label-lg text-on-surface-variant">{product.tagline}</p>
      <button type="button" tabIndex={-1} onClick={onOpen}
        className="flex cursor-pointer items-center gap-2 self-start text-label-lg font-semibold text-on-surface hover:text-secondary">
        View details <ArrowRight size={16} />
      </button>
    </div>
  );
}

/**
 * A banner of every app icon on glass, drifting left to right, larger in the middle. A pointer
 * shortcut only: the same products are reachable by name, so it is hidden from assistive tech.
 */
export default function IconBelt({ onSelect }: { onSelect(slug: string): void }) {
  const apps = products.filter((p) => p.category !== "books");
  const banner = useRef<HTMLDivElement>(null);
  const travel = useRef(0);
  const wrapper = useRef<HTMLDivElement>(null);
  // The belt stands still while a card is up, so the card stays over its icon.
  const held = useRef(false);
  const press = useRef({ pointerType: "mouse", wasShowing: false });
  const [card, setCard] = useState<{ product: Product; left: number } | null>(null);
  const reduced = useReducedMotion();

  const show = (product: Product, tile: HTMLElement) => {
    const box = wrapper.current!.getBoundingClientRect();
    const icon = tile.getBoundingClientRect();
    const centre = icon.left + icon.width / 2 - box.left;
    held.current = true;
    setCard({ product, left: Math.max(0, Math.min(centre - CARD_WIDTH / 2, box.width - CARD_WIDTH)) });
  };
  const hide = () => { held.current = false; setCard(null); };
  const open = (slug: string) => { hide(); onSelect(slug); };

  // A tap elsewhere or Escape closes the card.
  useEffect(() => {
    if (!card) return;
    const onPointerDown = (e: PointerEvent) => { if (!wrapper.current!.contains(e.target as Node)) hide(); };
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") hide(); };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [card]);

  useEffect(() => {
    const element = banner.current!;
    const tiles = Array.from(element.children) as HTMLElement[];
    let frame = 0;
    let before = 0;

    const place = () => {
      const width = element.clientWidth;
      const step = width < 640 ? 76 : 84;
      tiles.forEach((tile, index) => {
        const { x, scale } = beltPlace({ index, count: tiles.length, step, width, travel: travel.current });
        tile.style.transform = `translate3d(${x}px, -50%, 0) translateX(-50%) scale(${scale})`;
        tile.style.zIndex = String(Math.round(scale * 100));
      });
    };
    const tick = (now: number) => {
      // Capped, so a tab left in the background does not jump on return.
      if (before && !held.current) travel.current += (SPEED * Math.min(now - before, 50)) / 1000;
      before = now;
      place();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(place);
    resize.observe(element);
    // Runs only while on screen. With reduced motion the belt is laid out once and stays.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      before = 0;
      if (entry.isIntersecting && !reduced) frame = requestAnimationFrame(tick);
    });
    seen.observe(element);
    place();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
    };
  }, [reduced]);

  return (
    // Leaving is judged on the wrapper, so the pointer can travel from an icon up into its card.
    <div ref={wrapper} aria-hidden="true" className="relative"
      onPointerLeave={(e) => { if (e.pointerType === "mouse") hide(); }}>
      <Lights className="top-0 z-10 px-6" />
      {card && (
        <div className="absolute bottom-full z-30 max-w-full pb-3" style={{ left: card.left, width: CARD_WIDTH }}>
          <BeltCard product={card.product} onOpen={() => open(card.product.slug)} />
        </div>
      )}
      {/* The belt stops as soon as the mouse is over it, so an icon can be pointed at. */}
      <div ref={banner} className="belt dock-plate relative h-24 w-full overflow-hidden rounded-3xl sm:h-28"
        onPointerEnter={(e) => { if (e.pointerType === "mouse") held.current = true; }}>
        {apps.map((product) => (
          <button key={product.slug} type="button" tabIndex={-1} data-slug={product.slug} className="belt-tile"
            onPointerEnter={(e) => { if (e.pointerType === "mouse") show(product, e.currentTarget); }}
            onPointerDown={(e) => { press.current = { pointerType: e.pointerType, wasShowing: card?.product.slug === product.slug }; }}
            onClick={(e) => {
              if (opensOnClick({ ...press.current, detail: e.detail })) open(product.slug);
              else show(product, e.currentTarget);
            }}>
            <AppIcon product={product} size={48} />
          </button>
        ))}
      </div>
    </div>
  );
}
