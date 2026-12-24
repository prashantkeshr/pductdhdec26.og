"use client";

import { useEffect, useRef } from "react";
import { beltPlace } from "@/lib/belt";
import { products } from "@/lib/products";
import { useReducedMotion } from "@/lib/reducedMotion";
import AppIcon from "./AppIcon";

/** Pixels per second. */
const SPEED = 36;

/**
 * A banner of every app icon on glass, drifting left to right, larger in the middle. A pointer
 * shortcut only: the same products are reachable by name, so it is hidden from assistive tech.
 */
export default function IconBelt({ onSelect }: { onSelect(slug: string): void }) {
  const apps = products.filter((p) => p.category !== "books");
  const banner = useRef<HTMLDivElement>(null);
  const travel = useRef(0);
  const hovered = useRef(false);
  const reduced = useReducedMotion();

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
      if (before && !hovered.current) travel.current += (SPEED * Math.min(now - before, 50)) / 1000;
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
    <div
      ref={banner}
      aria-hidden="true"
      className="belt dock-plate relative h-24 w-full overflow-hidden rounded-3xl sm:h-28"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") hovered.current = true; }}
      onPointerLeave={() => { hovered.current = false; }}
    >
      {apps.map((product) => (
        <button key={product.slug} type="button" tabIndex={-1} title={product.name}
          onClick={() => onSelect(product.slug)} className="belt-tile">
          <AppIcon product={product} size={48} />
        </button>
      ))}
    </div>
  );
}
