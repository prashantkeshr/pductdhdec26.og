"use client";

import { useFestival } from "./Festive";

const TILE = 360;

const stops = (colours: string[]) => colours.map((c, i) => <stop key={i} offset={i / (colours.length - 1)} stopColor={c} />);

/** Pine needles along a gently waving branch, gathered into one path per shade of green. */
const PINE = (() => {
  const shades = ["", "", ""];
  for (let i = 0; i <= TILE / 4; i++) {
    const x = i * 4;
    const y = 20 + 5 * Math.sin((x / TILE) * Math.PI * 4);
    for (const side of [-1, 1]) {
      const length = 15 + ((i * 7 + (side + 1) * 5) % 13);
      const lean = 6 + ((i * 5) % 11);
      shades[(i + (side > 0 ? 1 : 0)) % 3] += `M${x} ${y.toFixed(1)}q${lean / 2} ${(side * length) / 3} ${lean} ${side * length}`;
    }
  }
  return shades;
})();

/** Points along a hanging strand. */
const strand = (count: number, from: number, to: number, top: number, sag: number) =>
  Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    return { x: from + (to - from) * t, y: top + 4 * sag * t * (1 - t) };
  });

const BEADS = [...strand(34, 0, TILE, 24, 46), ...strand(18, 0, TILE / 2, 30, 20), ...strand(18, TILE / 2, TILE, 30, 20)];
const BULBS = [...strand(9, 0, TILE / 2, 18, 16), ...strand(9, TILE / 2, TILE, 18, 16)];

type Kind = "red" | "stripe" | "frost" | "lace" | "star" | "holly";

/** One ornament, hung from (0, 0). */
function Ornament({ kind, r }: { kind: Kind; r: number }) {
  if (kind === "star") {
    return (
      <g transform={`translate(0 ${r}) scale(${r / 20})`}>
        <path d="M0-24L4-8 17-17 8-4 24 0 8 4 17 17 4 8 0 24-4 8-17 17-8 4-24 0-8-4-17-17-4-8Z" fill="url(#gilt)" stroke="#8a6318" strokeWidth="0.8" />
        <circle r="4" fill="#fff3c4" />
      </g>
    );
  }
  if (kind === "holly") {
    const leaf = "M0 0C6-9 11-3 17-8 17-1 24 0 28 4 21 6 21 13 14 11 12 17 5 11 0 0Z";
    return (
      <g transform="translate(0 8)">
        {[20, 90, 160].map((turn) => <path key={turn} d={leaf} transform={`rotate(${turn})`} fill="#2f6b3c" stroke="#d9c27a" strokeWidth="0.8" />)}
        <circle cx="-4" cy="4" r="5" fill="url(#ball-red)" />
        <circle cx="5" cy="3" r="5" fill="url(#ball-red)" />
        <circle cy="10" r="5" fill="url(#ball-red)" />
      </g>
    );
  }
  const fill = kind === "stripe" ? "url(#ball-green)" : kind === "frost" ? "url(#ball-frost)" : kind === "lace" ? "url(#ball-cream)" : "url(#ball-red)";
  return (
    <g>
      <circle cy="-2" r="3" stroke="url(#gilt)" strokeWidth="1.5" />
      <rect x={-r * 0.3} width={r * 0.6} height="7" rx="1.5" fill="url(#gilt)" />
      <g transform={`translate(0 ${r + 6})`}>
        <circle r={r} fill={fill} />
        {kind === "stripe" && [0.72, 0.36].map((w) => <ellipse key={w} rx={r * w} ry={r} stroke="#f6efe0" strokeOpacity="0.8" strokeWidth="2" />)}
        {kind === "stripe" && <path d={`M0 ${-r}V${r}`} stroke="#b3132a" strokeWidth="2.5" strokeDasharray="1 4" strokeLinecap="round" />}
        {kind === "frost" &&
          [[-0.45, -0.1], [0.3, -0.45], [0.45, 0.25], [-0.15, 0.5], [0.05, 0.05], [-0.55, 0.4]].map(([x, y]) => (
            <path key={`${x}${y}`} d={`M${x * r - 3} ${y * r}h6M${x * r} ${y * r - 3}v6M${x * r - 2} ${y * r - 2}l4 4m0-4l-4 4`} stroke="#fff" strokeWidth="0.8" />
          ))}
        {kind === "lace" && (
          <>
            <path d={`M${-r} 0Q${-r * 0.75} ${r * 0.45} ${-r * 0.5} 0T0 0T${r * 0.5} 0T${r} 0`} stroke="#b3132a" strokeWidth="2.5" />
            <path d={`M${-r * 0.9} ${-r * 0.35}Q0 ${-r * 0.1} ${r * 0.9} ${-r * 0.35}`} stroke="#b3132a" strokeWidth="4" strokeDasharray="1 7" strokeLinecap="round" />
            <path d={`M${-r * 0.7} ${r * 0.55}Q0 ${r * 0.8} ${r * 0.7} ${r * 0.55}`} stroke="#2f6b3c" strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" />
          </>
        )}
        {kind === "red" && <path d={`M${-r * 0.97} ${r * 0.2}Q0 ${r * 0.55} ${r * 0.97} ${r * 0.2}`} stroke="url(#gilt)" strokeWidth="3.5" strokeDasharray="6 2" />}
        <ellipse cx={-r * 0.35} cy={-r * 0.45} rx={r * 0.22} ry={r * 0.13} transform={`rotate(-35 ${-r * 0.35} ${-r * 0.45})`} fill="#fff" fillOpacity="0.75" />
      </g>
    </g>
  );
}

/** Where each ornament hangs: position along the tile, length of its thread, kind and radius. */
const HUNG: [number, number, Kind, number][][] = [
  [[34, 92, "red", 19], [104, 66, "stripe", 22], [180, 118, "star", 18], [254, 80, "frost", 21], [322, 108, "holly", 12]],
  [[40, 62, "star", 16], [112, 100, "lace", 22], [178, 74, "red", 23], [250, 124, "stripe", 16], [320, 70, "frost", 17]],
];

function Tile({ index }: { index: number }) {
  return (
    <svg viewBox={`0 -12 ${TILE} 212`} className="garland-tile" fill="none">
      {/* Red velvet, behind the greenery. */}
      <path d={`M0 -12H${TILE}V26C300 78 60 78 0 26Z`} fill="url(#velvet)" />
      <path d="M8 26C90 62 270 62 352 26M20 18C100 46 260 46 340 18" stroke="#4d0610" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
      <path d="M16 32C100 70 260 70 344 32" stroke="#ff9096" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M0 26C60 78 300 78 360 26" stroke="url(#gilt)" strokeWidth="2.5" />
      {["#1d5436", "#2d7048", "#4b8a5c"].map((colour, i) => (
        <path key={colour} d={PINE[i]} stroke={colour} strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <path d="M0 20Q45 30 90 20T180 20T270 20T360 20" stroke="#6b4526" strokeWidth="3.5" />
      {BEADS.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={i < 34 ? 5 : 3.5} fill="url(#ball-red)" />)}
      {BULBS.map((b, i) => (
        <g key={i} className="garland-bulb" style={{ animationDelay: `${-((i * 0.37 + index) % 2.4)}s` }}>
          <circle cx={b.x} cy={b.y} r="9" fill="url(#glow)" />
          <circle cx={b.x} cy={b.y} r="2.2" fill="#fff6d8" />
        </g>
      ))}
      {HUNG[index % 2].map(([x, drop, kind, r], i) => (
        <g key={x} transform={`translate(${x} 22)`}>
          <g className="garland-hang" style={{ animationDelay: `${-((i + index * 3) * 0.6) % 5}s` }}>
            <path d={`M0 0V${drop}`} stroke="#c9a45a" strokeWidth="1" />
            <circle cy={drop * 0.55} r="2" fill="url(#gilt)" />
            <g transform={`translate(0 ${drop})`}><Ornament kind={kind} r={r} /></g>
          </g>
        </g>
      ))}
    </svg>
  );
}

/** A satin bow. It brings its own colours, so it can sit on any box. */
export function Bow() {
  return (
    <svg aria-hidden="true" viewBox="-80 -40 160 150" className="garland-bow" fill="none">
      <defs>
        <linearGradient id="velvet" x1="0" y1="0" x2="0" y2="1">{stops(["#6e0814", "#c4102c", "#870a1b"])}</linearGradient>
        <linearGradient id="gilt" x1="0" y1="0" x2="1" y2="1">{stops(["#fff0bd", "#d4a23a", "#f3d27a"])}</linearGradient>
      </defs>
      <path d="M-6 8C-18 40-34 66-46 92l14-4 6 14C-16 74-4 46 4 12ZM6 8C12 44 26 70 44 88l-15 0-2 15C10 80 0 48-4 12Z" fill="url(#velvet)" stroke="url(#gilt)" strokeWidth="1.2" />
      <path d="M0 0C-24-34-72-36-70-8S-30 26 0 6ZM0 0C24-34 72-36 70-8S30 26 0 6Z" fill="url(#velvet)" stroke="url(#gilt)" strokeWidth="1.5" />
      <path d="M-6 0C-24-14-48-20-58-10M6 0C24-14 48-20 58-10" stroke="#4d0610" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
      <rect x="-11" y="-10" width="22" height="22" rx="7" fill="url(#velvet)" stroke="url(#gilt)" strokeWidth="1.5" />
    </svg>
  );
}

/** A Christmas garland across the top of a box: red velvet, pine, beads, warm lights and ornaments. */
export default function Garland() {
  if (useFestival()?.id !== "christmas") return null;
  return (
    <div aria-hidden="true" className="garland">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="velvet" x1="0" y1="0" x2="0" y2="1">{stops(["#6e0814", "#c4102c", "#870a1b"])}</linearGradient>
          <linearGradient id="gilt" x1="0" y1="0" x2="1" y2="1">{stops(["#fff0bd", "#d4a23a", "#f3d27a"])}</linearGradient>
          <radialGradient id="ball-red" cx="0.34" cy="0.3" r="0.75">{stops(["#ff9aa0", "#cf1830", "#560611"])}</radialGradient>
          <radialGradient id="ball-green" cx="0.34" cy="0.3" r="0.75">{stops(["#c9e6d2", "#4f8a6a", "#163d2b"])}</radialGradient>
          <radialGradient id="ball-frost" cx="0.34" cy="0.3" r="0.75">{stops(["#f4fbf6", "#a9c4b6", "#5e7d70"])}</radialGradient>
          <radialGradient id="ball-cream" cx="0.34" cy="0.3" r="0.75">{stops(["#ffffff", "#efe3cc", "#a8936b"])}</radialGradient>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <div className="garland-row">
        {Array.from({ length: 8 }, (_, i) => <Tile key={i} index={i} />)}
      </div>
      <Bow />
    </div>
  );
}
