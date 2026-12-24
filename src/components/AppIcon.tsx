"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { GLYPHS } from "@/lib/glyphs";
import { LOGOS } from "@/lib/logos";
import type { Product } from "@/lib/products";
import { useReducedMotion } from "@/lib/reducedMotion";

const SQUIRCLE = "M50 0C89 0 100 11 100 50S89 100 50 100 0 89 0 50 11 0 50 0Z";

interface AppIconProps {
  product: Pick<Product, "slug" | "color">;
  size: number;
  /** Draws the strokes in on mount. */
  animate?: boolean;
  /** Shares the icon between two places, e.g. a card and the drawer header. */
  layoutId?: string;
}

/** Decorative: the product name is always given by the surrounding text or label. */
export default function AppIcon({ product, size, animate, layoutId }: AppIconProps) {
  const reduced = useReducedMotion();
  const glyph = Math.round(size * 0.58);
  const logo = LOGOS[product.slug];
  const art = Math.round(size * 0.76);

  return (
    <motion.span
      layoutId={reduced ? undefined : layoutId}
      aria-hidden="true"
      className={logo ? "app-icon app-icon-has-logo" : "app-icon"}
      style={{ width: size, height: size, "--accent": product.color } as CSSProperties}
    >
      <span className="app-icon-glow" />
      <svg className="app-icon-container" viewBox="0 0 100 100">
        <path d={SQUIRCLE} vectorEffect="non-scaling-stroke" />
      </svg>
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is.
        <img className="app-icon-logo" src={logo} alt="" width={art} height={art} />
      ) : (
        <svg className={animate ? "app-icon-glyph app-icon-draw" : "app-icon-glyph"} viewBox="0 0 24 24" width={glyph} height={glyph}>
          {GLYPHS[product.slug]?.map((d) => <path key={d} d={d} pathLength={1} />)}
        </svg>
      )}
    </motion.span>
  );
}
