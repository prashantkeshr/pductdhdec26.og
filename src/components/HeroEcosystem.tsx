"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HUB_RINGS, hubPosition, opensOnClick } from "@/lib/hub";
import { CATEGORY_LABELS, STATUS_DOT, STATUS_LABEL, type Product } from "@/lib/products";
import { hubProducts } from "@/lib/select";
import AppIcon from "./AppIcon";
import { BrandMark } from "./SiteChrome";

const TILT_DEGREES = 16;
// Visibility is transitioned too, otherwise it flips at once and cuts off the fade-out.
const FADE = "transition-[opacity,visibility] duration-150 motion-reduce:transition-none";

interface NodeProps {
  product: Product;
  index: number;
  active: boolean;
  /** Mouse over the node. */
  onHover: (slug: string) => void;
  /** Keyboard focus or first tap. */
  onPick: (slug: string) => void;
  onSelect: (slug: string) => void;
}

/** Runs onSelect for a plain click and leaves "open in a new tab" to the browser. */
function plainClick(e: MouseEvent, run: () => void) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  run();
}

function HubNode({ product, index, active, onHover, onPick, onSelect }: NodeProps) {
  const point = hubPosition(index, hubProducts().length);
  const press = useRef({ pointerType: "mouse", wasShowing: false });
  const descriptionId = `hub-about-${product.slug}`;

  const tilt = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    e.currentTarget.style.setProperty("--tilt-x", `${-y * TILT_DEGREES}deg`);
    e.currentTarget.style.setProperty("--tilt-y", `${x * TILT_DEGREES}deg`);
  };

  const click = (e: MouseEvent) => plainClick(e, () => {
    if (opensOnClick({ ...press.current, detail: e.detail })) onSelect(product.slug);
    else onPick(product.slug);
  });

  return (
    <li
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${active ? "z-20" : "z-10"}`}
      style={{ left: `${point.x}%`, top: `${point.y}%` }}
    >
      <div className="hub-enter" style={{ "--i": index } as CSSProperties}>
        <div className="hub-float" data-active={active || undefined}>
          <Link
            href={`/products/${product.slug}/`}
            data-hub-node
            data-active={active || undefined}
            aria-label={product.name}
            aria-describedby={descriptionId}
            className="hub-node relative flex rounded-2xl"
            onPointerDown={(e) => { press.current = { pointerType: e.pointerType, wasShowing: active }; }}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") onHover(product.slug); }}
            onPointerMove={tilt}
            onPointerLeave={(e) => {
              if (e.pointerType !== "mouse") return;
              e.currentTarget.style.removeProperty("--tilt-x");
              e.currentTarget.style.removeProperty("--tilt-y");
            }}
            onFocus={() => onPick(product.slug)}
            onClick={click}
          >
            {/* zoom, not scale: grows the hit area along with the icon. */}
            <span className="hub-tilt flex sm:[zoom:1.1] lg:[zoom:1.15]">
              <AppIcon product={product} size={56} animate={active} />
            </span>
          </Link>
          <span id={descriptionId} hidden>
            {CATEGORY_LABELS[product.category]}, {STATUS_LABEL[product.status]}
          </span>
        </div>
      </div>
    </li>
  );
}

/** Fine-line orbit drawing behind the hub. Decorative only. */
function OrbitRings() {
  return (
    <svg viewBox="0 0 1000 1000" fill="none" aria-hidden="true" className="absolute inset-0 w-full h-full">
      <defs>
        <radialGradient id="hub-core">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#7B2CBF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#7B2CBF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hub-orbit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#2563EB" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#7B2CBF" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <circle cx="500" cy="500" r="400" fill="url(#hub-core)" />
      <circle className="hub-dial" cx="500" cy="500" r="480" stroke="var(--color-outline)" strokeOpacity="0.45" strokeWidth="6" strokeDasharray="1.5 23.63" />
      {[HUB_RINGS.inner, HUB_RINGS.outer].map((r) => (
        <circle key={r} className="hub-ring" cx="500" cy="500" r={r * 10} pathLength={1} stroke="url(#hub-orbit)" strokeWidth="2" />
      ))}
      <circle cx="500" cy="500" r="165" stroke="var(--color-outline)" strokeOpacity="0.25" strokeWidth="1.5" />
    </svg>
  );
}

export default function HeroEcosystem({ onSelect }: { onSelect(slug: string): void }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  // Outlives `active`, so the caption keeps its text while it fades out.
  const [last, setLast] = useState<Product | null>(null);
  const products = hubProducts();
  const stage = useRef<HTMLDivElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);
  const active = hovered ?? picked;
  const remember = (slug: string) => setLast(products.find((p) => p.slug === slug) ?? null);
  const hover = (slug: string) => { setHovered(slug); remember(slug); };
  // Focus or tap takes over from a resting mouse, so the caption matches what Enter opens.
  const pick = (slug: string) => { setHovered(null); setPicked(slug); remember(slug); };

  // A tap elsewhere or Escape closes the caption.
  useEffect(() => {
    if (!active) return;
    const close = () => { setHovered(null); setPicked(null); };
    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (!(e.target as Element).closest("[data-hub-node], [data-hub-caption]")) close();
    };
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    // Hover ends on leaving the whole hub, not one node, so the caption link stays reachable.
    <div
      ref={stage}
      data-offscreen={offscreen || undefined}
      className="w-full max-w-[560px] mx-auto"
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setHovered(null); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPicked(null); }}
    >
      <div className="relative aspect-square">
        <OrbitRings />
        <div aria-hidden="true" className="hub-core absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center size-[72px] sm:size-24 rounded-full">
          <BrandMark size={52} />
        </div>
        <ul aria-label="Dhurta products" className="absolute inset-0">
          {products.map((product, index) => (
            <HubNode key={product.slug} product={product} index={index} active={active === product.slug}
              onHover={hover} onPick={pick} onSelect={onSelect} />
          ))}
        </ul>
      </div>
      {/* Below the stage so it never covers an icon; fixed height so nothing shifts. */}
      <div className="relative mt-4 h-16">
        <p className={`absolute inset-0 flex items-center justify-center text-center font-mono text-mono-sm text-on-surface-variant ${FADE} ${active ? "invisible opacity-0" : "opacity-100"}`}>
          <span className="pointer-coarse:hidden">Hover or focus an icon for details</span>
          <span className="hidden pointer-coarse:inline">Tap an icon for details, tap again to open</span>
        </p>
        {last && (
          // A pointer shortcut that repeats the node's link, so it is left out of the tab order.
          <Link
            href={`/products/${last.slug}/`}
            data-hub-caption
            tabIndex={-1}
            aria-hidden="true"
            // Safari would otherwise blur the node and hide the caption before the click lands.
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => plainClick(e, () => onSelect(last.slug))}
            className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-max max-w-full flex items-center gap-4 rounded-lg border border-outline-variant bg-surface-high px-4 hover:border-secondary ${FADE} ${
              active ? "opacity-100" : "invisible opacity-0"
            }`}
          >
            <span className="flex flex-col gap-1">
              <span className="font-body text-label-lg font-semibold text-on-surface">{last.name}</span>
              <span className="flex items-center gap-2 font-mono text-mono-sm text-on-surface-variant">
                {CATEGORY_LABELS[last.category]}
                <span className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[last.status]}`} />
                  {STATUS_LABEL[last.status]}
                </span>
              </span>
            </span>
            <ArrowRight size={16} className="shrink-0 text-on-surface" />
          </Link>
        )}
      </div>
    </div>
  );
}
