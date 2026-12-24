import type { CSSProperties, ReactNode, SVGProps } from "react";

/** Theme colours, so every drawing follows light and dark. */
export const TEAL = "var(--color-tertiary)";
export const VIOLET = "var(--color-secondary)";
export const BLUE = "var(--color-primary)";
export const INK = "var(--color-on-surface)";
export const LINE = "var(--color-outline)";
export const PANEL = "var(--color-surface-mid)";
export const DEEP = "var(--color-surface-lowest)";

/** Rounded so the server and the browser print the same numbers. */
export const n = (v: number) => Math.round(v * 100) / 100;

export type Point = [number, number];
export const path = (points: Point[], close = false) =>
  `M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}${close ? "Z" : ""}`;

/** Isometric projection around an origin on the drawing: x runs down right, y down left, z up. */
export const iso = (ox: number, oy: number) => (x: number, y: number, z = 0): Point =>
  [ox + (x - y) * 0.866, oy + (x + y) * 0.5 - z];

/** A solid seen from above: top and the two near sides, shaded to read as depth. */
export function Box({ at, x, y, z = 0, w, d, h, stroke = LINE, tint = stroke }: {
  at: ReturnType<typeof iso>; x: number; y: number; z?: number; w: number; d: number; h: number;
  stroke?: string; tint?: string;
}) {
  const faces = [
    { d: path([at(x, y, z + h), at(x + w, y, z + h), at(x + w, y + d, z + h), at(x, y + d, z + h)], true), shade: 0.16 },
    { d: path([at(x, y + d, z + h), at(x + w, y + d, z + h), at(x + w, y + d, z), at(x, y + d, z)], true), shade: 0.08 },
    { d: path([at(x + w, y, z + h), at(x + w, y + d, z + h), at(x + w, y + d, z), at(x + w, y, z)], true), shade: 0.03 },
  ];
  return (
    <g strokeLinejoin="round">
      {faces.map((f) => (
        <g key={f.d}>
          <path d={f.d} fill={PANEL} />
          <path d={f.d} fill={tint} fillOpacity={f.shade} stroke={stroke} />
        </g>
      ))}
    </g>
  );
}

/** A line with a soft halo. A wide faint stroke is far cheaper than a filter. */
export function Glow({ d, color, width = 1.25, ...rest }: { d: string; color: string; width?: number } & SVGProps<SVGPathElement>) {
  return (
    <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
      <path className="rw-halo" d={d} strokeWidth={width * 5} />
      <path d={d} strokeWidth={width} {...rest} />
    </g>
  );
}

/** A spark that travels along a path, drawn as one short dash moving down the stroke. */
export function Pulse({ d, color, seconds = 3, delay = 0, length = 7, width = 2.5, main }: {
  d: string; color: string; seconds?: number; delay?: number; length?: number; width?: number;
  /** Still moves where only a few parts of a drawing do. */
  main?: boolean;
}) {
  return (
    <path className={main ? "rw-pulse rw-key" : "rw-pulse"} d={d} pathLength={100} fill="none" stroke={color} strokeWidth={width}
      strokeLinecap="round" strokeDasharray={`${length} ${100 - length}`} style={timing(seconds, delay)} />
  );
}

export const timing = (seconds: number, delay = 0) =>
  ({ animationDuration: `${seconds}s`, animationDelay: `${-delay}s` }) as CSSProperties;

export function Drawing({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 480 300" role="img" aria-label={label} fill="none" strokeWidth="1"
      className="block h-auto w-full">
      {children}
    </svg>
  );
}
