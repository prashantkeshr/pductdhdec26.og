"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import Link from "next/link";
import { HUB_RINGS, hubPosition, opensOnClick, tooltipPlacement } from "@/lib/hub";
import { CATEGORY_LABELS, STATUS_DOT, STATUS_LABEL, type Product } from "@/lib/products";
import { hubProducts } from "@/lib/select";
import AppIcon from "./AppIcon";
import { BrandMark } from "./SiteChrome";

const TILT_DEGREES = 16;

const SIDE = { above: "bottom-full pb-3", below: "top-full pt-3" } as const;
const ALIGN = { start: "left-0", center: "left-1/2 -translate-x-1/2", end: "right-0" } as const;

interface NodeProps {
  product: Product;
  index: number;
  active: boolean;
  setActive: (next: (current: string | null) => string | null) => void;
  onSelect: (slug: string) => void;
}

function HubNode({ product, index, active, setActive, onSelect }: NodeProps) {
  const point = hubPosition(index);
  const { side, align } = tooltipPlacement(point);
  const press = useRef({ pointerType: "mouse", wasShowing: false });
  const tooltipId = `hub-tip-${product.slug}`;

  const show = () => setActive(() => product.slug);
  const hide = () => setActive((current) => (current === product.slug ? null : current));

  const tilt = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    // The tooltip is a child too, so clamp to the icon box.
    const offset = (at: number, size: number) => Math.min(Math.max(at / size - 0.5, -0.5), 0.5);
    const x = offset(e.clientX - box.left, box.width);
    const y = offset(e.clientY - box.top, box.height);
    e.currentTarget.style.setProperty("--tilt-x", `${-y * TILT_DEGREES}deg`);
    e.currentTarget.style.setProperty("--tilt-y", `${x * TILT_DEGREES}deg`);
  };

  const click = (e: MouseEvent) => {
    // Let the browser handle "open in a new tab".
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (opensOnClick({ ...press.current, detail: e.detail })) onSelect(product.slug);
    else show();
  };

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
            aria-describedby={tooltipId}
            className="hub-node relative flex rounded-2xl"
            onPointerDown={(e) => { press.current = { pointerType: e.pointerType, wasShowing: active }; }}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") show(); }}
            onPointerMove={tilt}
            onPointerLeave={(e) => {
              if (e.pointerType !== "mouse") return;
              e.currentTarget.style.removeProperty("--tilt-x");
              e.currentTarget.style.removeProperty("--tilt-y");
              hide();
            }}
            onFocus={show}
            onBlur={hide}
            onClick={click}
          >
            {/* zoom, not scale: grows the icon and its hit area but not the tooltip text. */}
            <span className="hub-tilt flex sm:[zoom:1.1] lg:[zoom:1.15]">
              <AppIcon product={product} size={56} animate={active} />
            </span>
            {/* Inside the link: it can be hovered, and tapping it counts as the second tap. */}
            <span
              id={tooltipId}
              role="tooltip"
              className={`absolute w-max ${SIDE[side]} ${ALIGN[align]} transition-opacity duration-150 motion-reduce:transition-none ${
                active ? "opacity-100" : "invisible opacity-0 pointer-events-none"
              }`}
            >
              <span className="flex flex-col gap-1 rounded-lg border border-outline-variant bg-surface-high px-3 py-2 text-left shadow-lg shadow-black/25">
                <span className="font-body text-label-lg font-semibold text-on-surface">{product.name}</span>
                <span className="flex items-center gap-2 font-mono text-mono-sm text-on-surface-variant">
                  {CATEGORY_LABELS[product.category]}
                  <span className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[product.status]}`} />
                    {STATUS_LABEL[product.status]}
                  </span>
                </span>
              </span>
            </span>
          </Link>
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
  const [active, setActive] = useState<string | null>(null);

  // A tap elsewhere or Escape closes the tooltip.
  useEffect(() => {
    if (!active) return;
    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (!(e.target as Element).closest("[data-hub-node]")) setActive(null);
    };
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <div className="w-full max-w-[560px] mx-auto">
      <div className="relative aspect-square">
        <OrbitRings />
        <div aria-hidden="true" className="hub-core absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center size-[72px] sm:size-24 rounded-full">
          <BrandMark size={36} />
        </div>
        <ul aria-label="Dhurta products" className="absolute inset-0">
          {hubProducts().map((product, index) => (
            <HubNode key={product.slug} product={product} index={index} active={active === product.slug}
              setActive={setActive} onSelect={onSelect} />
          ))}
        </ul>
      </div>
      <p className="hidden pointer-coarse:block mt-3 text-center font-mono text-mono-sm text-on-surface-variant">
        Tap an icon for details, tap again to open
      </p>
    </div>
  );
}
