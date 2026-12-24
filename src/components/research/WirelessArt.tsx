import { BLUE, Drawing, Glow, INK, LINE, PANEL, Pulse, TEAL, VIOLET, n, path, timing } from "./draw";

/** Half a ring to one side of a transmitter: `side` is 1 for right, -1 for left. */
const arc = (x: number, y: number, r: number, side: 1 | -1) =>
  `M${n(x + side * r * 0.6)} ${n(y - r * 0.8)}A${r} ${r} 0 0 ${side === 1 ? 1 : 0} ${n(x + side * r * 0.6)} ${n(y + r * 0.8)}`;

/** A lattice mast: two tapering legs, cross bracing and sector panels at the head. */
function Mast({ x, top, base, half }: { x: number; top: number; base: number; half: number }) {
  const leg = (t: number, side: number) => [x + side * (2 + (half - 2) * t), top + (base - top) * t] as [number, number];
  const rungs = [0, 0.16, 0.34, 0.54, 0.76, 1];
  return (
    <g stroke={INK} strokeOpacity="0.75" strokeLinejoin="round">
      <path d={path([leg(0, -1), leg(1, -1)]) + path([leg(0, 1), leg(1, 1)])} strokeWidth="1.5" />
      {rungs.slice(1).map((t, i) => (
        <path key={t} strokeOpacity="0.55" d={path([leg(rungs[i], -1), leg(t, 1), leg(t, -1), leg(rungs[i], 1)])} />
      ))}
      <path d={`M${x} ${top}v-12`} />
      {[-9, 5].map((dx) => <rect key={dx} x={x + dx} y={top - 4} width="4" height="18" rx="1" fill={PANEL} />)}
      <circle className="rw-blink" style={timing(2.4)} cx={x} cy={top - 14} r="2.5" fill={VIOLET} stroke="none" />
    </g>
  );
}

const longLink = "M180 66C250 12 340 26 412 108";
/** One period is 40 wide, so sliding by 40 loops without a seam. */
const wave = (y: number, height: number) => `M-40 ${y}q10 ${-height} 20 0t20 0${"t20 0".repeat(24)}`;

/** A near link between two handhelds, a long one between two masts, and several channels side by side. */
export default function WirelessArt() {
  return (
    <Drawing label="A short-range link between two handheld devices and a long-range link between two radio masts">
      {/* Ground in perspective and far hills. */}
      <g stroke={LINE} strokeOpacity="0.28">
        {[196, 206, 220, 240].map((y) => <path key={y} d={`M0 ${y}H480`} />)}
        {[-360, -240, -120, 0, 120, 240, 360, 480, 600, 720, 840].map((x) => (
          <path key={x} d={path([[240 + (x - 240) * 0.18, 188], [x, 252]])} />
        ))}
      </g>
      <path d="M0 188l46-20 34 12 58-34 52 30 40-12 62 24 54-30 48 26 40-18 46 22" stroke={LINE} strokeOpacity="0.55" />

      {/* Long range. */}
      {[16, 28, 40].map((r, i) => (
        <g key={r} className="rw-blink" style={timing(2.4, 2.4 - i * 0.5)}>
          <Glow d={arc(180, 66, r, -1)} color={BLUE} />
          <Glow d={arc(180, 66, r, 1)} color={BLUE} />
        </g>
      ))}
      <Mast x={180} top={66} base={204} half={24} />
      <Mast x={412} top={108} base={190} half={14} />
      {[11, 20].map((r, i) => (
        <path key={r} className="rw-blink" style={timing(2.4, 1.2 - i * 0.5)} d={arc(412, 108, r, -1) + arc(412, 108, r, 1)} stroke={BLUE} />
      ))}
      {[0, 7, 14].map((dy, i) => (
        <g key={dy} transform={`translate(0 ${dy - 7})`}>
          <path d={longLink} stroke={TEAL} strokeOpacity={0.45 - i * 0.08} />
          <Pulse d={longLink} color={TEAL} seconds={2.4} delay={i * 0.55} length={10} main={i === 0} />
        </g>
      ))}

      {/* Short range. */}
      {[[36, 172], [118, 184]].map(([x, y]) => (
        <g key={x}>
          <rect x={x} y={y} width="28" height="50" rx="6" fill={PANEL} stroke={INK} strokeWidth="1.25" />
          <rect x={x + 4} y={y + 7} width="20" height="34" rx="2" stroke={LINE} />
          <path d={`M${x + 10} ${y + 45}h8`} stroke={INK} strokeLinecap="round" />
          <path d={`M${x + 8} ${y + 17}h12M${x + 8} ${y + 24}h8M${x + 8} ${y + 31}h10`} stroke={TEAL} strokeOpacity="0.7" strokeLinecap="round" />
        </g>
      ))}
      {[10, 18, 26].map((r, i) => (
        <path key={r} className={i === 1 ? "rw-blink rw-key" : "rw-blink"} style={timing(1.8, 1.8 - i * 0.35)} d={arc(64, 191, r, 1) + arc(118, 203, r, -1)} stroke={VIOLET} strokeWidth="1.5" strokeLinecap="round" />
      ))}

      {/* Parallel channels. */}
      <rect x="20" y="252" width="440" height="42" rx="8" fill={PANEL} fillOpacity="0.6" stroke={LINE} strokeOpacity="0.45" />
      <svg x="28" y="252" width="424" height="42" viewBox="28 252 424 42">
        {[{ y: 262, h: 8, c: TEAL, t: 1.6 }, { y: 273, h: 12, c: BLUE, t: 1.1 }, { y: 284, h: 6, c: VIOLET, t: 0.8 }].map((w) => (
          <path key={w.y} className={w.c === BLUE ? "rw-wave rw-key" : "rw-wave"} style={timing(w.t)} d={wave(w.y, w.h)} stroke={w.c} strokeWidth="1.25" />
        ))}
      </svg>
    </Drawing>
  );
}
