/** Ring radii as a percentage of the square hub stage. */
export const HUB_RINGS = { inner: 27, outer: 40 } as const;

export interface Point {
  x: number;
  y: number;
}

// Rounded so the server and the browser print the same style string.
const round = (n: number) => Math.round(n * 100) / 100;

/** Eight places, clockwise from the top, alternating outer (even) and inner (odd). */
export function hubPosition(index: number): Point {
  const angle = (index * Math.PI) / 4;
  const r = index % 2 ? HUB_RINGS.inner : HUB_RINGS.outer;
  return { x: round(50 + r * Math.sin(angle)), y: round(50 - r * Math.cos(angle)) };
}

/** Keeps a node's tooltip on the stage by opening it toward the middle. */
export function tooltipPlacement({ x, y }: Point) {
  return {
    side: y < 35 ? "below" : "above",
    align: x < 40 ? "start" : x > 60 ? "end" : "center",
  } as const;
}

/**
 * Touch has no hover, so the first tap only shows the tooltip.
 * `detail` is 0 for keyboard and assistive-technology activation.
 */
export function opensOnClick({ pointerType, wasShowing, detail }: {
  pointerType: string;
  wasShowing: boolean;
  detail: number;
}): boolean {
  return detail === 0 || pointerType === "mouse" || wasShowing;
}
