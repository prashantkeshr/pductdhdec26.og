/* The outside of a box dressed like a Christmas window: velvet swags, tied-back curtains,
   pine garlands with lights and baubles, and a wreath at the top. */

import { Bow } from "./Garland";

const GREENS = ["#14402a", "#1f5c3a", "#38804f"];

/** Needles along a run of branch, one path per shade. */
function needles(point: (i: number) => [number, number, number], count: number, reach: number) {
  const paths = ["", "", ""];
  for (let i = 0; i < count; i++) {
    const [x, y, heading] = point(i);
    for (const side of [-1, 1]) {
      const angle = heading + side * (0.6 + ((i * 7) % 9) / 14);
      const length = reach * (0.6 + ((i * 11 + side * 3 + 3) % 10) / 22);
      paths[(i + (side > 0 ? 1 : 0)) % 3] += `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(angle) * length).toFixed(1)} ${(Math.sin(angle) * length).toFixed(1)}`;
    }
  }
  return paths;
}

const Pine = ({ paths }: { paths: string[] }) =>
  paths.map((d, i) => <path key={i} d={d} stroke={GREENS[i]} strokeWidth="1.8" strokeLinecap="round" />);

const RUN = needles((i) => [i * 3, 30 + 4 * Math.sin((i / 40) * Math.PI * 2), 0], 41, 24);
const RING = needles((i) => {
  const a = (i / 70) * Math.PI * 2;
  return [Math.cos(a) * 34, Math.sin(a) * 34, a + Math.PI / 2];
}, 70, 17);

function Bauble({ x, y, r, gold }: { x: number; y: number; r: number; gold?: boolean }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={gold ? "url(#wd-gold)" : "url(#wd-red)"} />
      <circle cx={x - r * 0.35} cy={y - r * 0.4} r={r * 0.22} fill="#fff" fillOpacity="0.8" />
    </>
  );
}

const Light = ({ x, y, late }: { x: number; y: number; late: number }) => (
  <g className="garland-bulb" style={{ animationDelay: `${-late}s` }}>
    <circle cx={x} cy={y} r="7" fill="url(#wd-glow)" />
    <circle cx={x} cy={y} r="1.8" fill="#fff6d8" />
  </g>
);

/** A thick pine garland, repeated along the width. */
function PineRun({ className }: { className: string }) {
  return (
    <div className={`wd-run ${className}`}>
      {Array.from({ length: 12 }, (_, i) => (
        <svg key={i} viewBox="0 0 120 60" width="120" height="60" fill="none" overflow="visible">
          <Pine paths={RUN} />
          <Bauble x={28} y={34} r={8} gold={i % 2 === 1} />
          <Bauble x={84} y={27} r={6} gold={i % 2 === 0} />
          {[10, 46, 66, 104].map((x, k) => <Light key={x} x={x} y={k % 2 ? 38 : 24} late={(i + k) * 0.43 % 2} />)}
        </svg>
      ))}
    </div>
  );
}

/** A velvet drape swagged from the top, stretched to its share of the width. */
function Swag() {
  const hem = "M0 20C40 112 260 112 300 20";
  return (
    <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="wd-swag" fill="none">
      <path d="M0 0H300V20C260 112 40 112 0 20Z" fill="url(#wd-velvet)" />
      {[0, 1, 2].map((k) => (
        <g key={k} strokeLinecap="round">
          <path d={`M2 ${4 + k * 6}C50 ${30 + k * 22} 250 ${30 + k * 22} 298 ${4 + k * 6}`} stroke="#3a0309" strokeOpacity="0.65" strokeWidth="8" />
          <path d={`M10 ${12 + k * 6}C60 ${40 + k * 22} 240 ${40 + k * 22} 290 ${12 + k * 6}`} stroke="#ff4d60" strokeOpacity="0.4" strokeWidth="4" />
        </g>
      ))}
      <path d={hem} stroke="#c8922c" strokeWidth="9" strokeDasharray="1.5 2" />
      <path d={hem} stroke="#f7d98a" strokeWidth="2.5" />
    </svg>
  );
}

/** One side curtain, pinched where it is tied back. The right one is the left, mirrored. */
function Curtain({ side }: { side: "left" | "right" }) {
  const edge = "M78 0C74 90 56 180 22 232C44 262 58 330 64 400";
  return (
    <div className={`wd-curtain wd-${side}`}>
      <svg viewBox="0 0 80 400" preserveAspectRatio="none" fill="none" className="h-full w-full">
        <path d={`M0 0H78${edge.slice(7)}H0Z`} fill="url(#wd-pleats)" />
        {["M16 0C16 90 12 180 8 232C14 290 14 340 14 400", "M38 0C36 90 28 180 13 232C24 290 30 340 32 400", "M58 0C55 90 42 180 18 232C34 290 46 340 49 400"].map((d) => (
          <g key={d}>
            <path d={d} stroke="#3a0309" strokeOpacity="0.6" strokeWidth="7" />
            <path d={d} transform="translate(5 0)" stroke="#ff5466" strokeOpacity="0.38" strokeWidth="3" />
          </g>
        ))}
        <path d={edge} stroke="#c8922c" strokeWidth="6" strokeDasharray="1.5 2" />
        <path d={edge} stroke="#f7d98a" strokeWidth="1.5" />
      </svg>
      {/* The tie-back: a gold cord, its tassel, and a sprig with a bauble. */}
      <svg viewBox="-30 -30 60 90" className="wd-tie" fill="none">
        <path d="M-26-2C-12 8 6 8 18-4" stroke="url(#wd-gold)" strokeWidth="6" strokeLinecap="round" />
        <path d="M0 6V34" stroke="#d9a83c" strokeWidth="2" />
        <path d="M-5 34H5L9 56H-9Z" fill="url(#wd-gold)" />
        <path d="M-4 40V56M0 40V56M4 40V56" stroke="#8a6318" strokeWidth="1" />
        <Pine paths={needles((i) => [-22 + i * 4, -6 + i * 0.6, 0], 11, 13)} />
        <Bauble x={0} y={0} r={10} />
      </svg>
    </div>
  );
}

export default function WindowDressing() {
  return (
    <div aria-hidden="true" className="wd">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="wd-velvet" x1="0" y1="0" x2="1" y2="0">
            {["#4c030d", "#a80b23", "#dc1c36", "#86071a", "#b80f28", "#e0233d", "#8c081d", "#4c030d"].map((c, i) => <stop key={i} offset={i / 7} stopColor={c} />)}
          </linearGradient>
          <linearGradient id="wd-pleats" x1="0" y1="0" x2="1" y2="0">
            {["#4c030d", "#b30d26", "#6e0614", "#cf1831", "#7a0718", "#b80f28"].map((c, i) => <stop key={i} offset={i / 5} stopColor={c} />)}
          </linearGradient>
          <radialGradient id="wd-red" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#ff8f96" /><stop offset="0.4" stopColor="#c8102e" /><stop offset="1" stopColor="#4c030d" />
          </radialGradient>
          <radialGradient id="wd-gold" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#fff3c4" /><stop offset="0.45" stopColor="#d9a83c" /><stop offset="1" stopColor="#7a5210" />
          </radialGradient>
          <radialGradient id="wd-glow">
            <stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <Curtain side="left" />
      <Curtain side="right" />
      <div className="wd-swags"><Swag /><Swag /><span className="wd-third"><Swag /></span></div>
      <PineRun className="wd-top" />
      <PineRun className="wd-sill" />

      <div className="wd-wreath">
        <svg viewBox="-56 -56 112 112" fill="none" className="h-full w-full">
          <Pine paths={RING} />
          {[30, 95, 150, 215, 270, 330].map((deg, i) => (
            <Bauble key={deg} x={Math.cos((deg * Math.PI) / 180) * 34} y={Math.sin((deg * Math.PI) / 180) * 34} r={6} gold={i % 2 === 0} />
          ))}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <Light key={deg} x={Math.cos((deg * Math.PI) / 180) * 36} y={Math.sin((deg * Math.PI) / 180) * 36} late={i * 0.3} />
          ))}
        </svg>
        <Bow />
      </div>
    </div>
  );
}
