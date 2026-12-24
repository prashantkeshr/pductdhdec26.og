import { BLUE, Drawing, Glow, INK, LINE, PANEL, Pulse, TEAL, VIOLET, path, timing, type Point } from "./draw";

/** A pane standing across the traffic, seen at an angle: `x` is its near-left edge. */
const pane = (x: number, inset = 0): Point[] => [
  [x + inset, 68 + inset * 1.5], [x + 44 - inset, 42 + inset * 1.5],
  [x + 44 - inset, 232 - inset * 1.5], [x + inset, 258 - inset * 1.5],
];
const panes = [96, 156, 216];

/** Traffic crosses three layers of checks. Clean lanes reach the computer; the others are stopped. */
export default function CyberArt() {
  return (
    <Drawing label="Network traffic passing through three layers of checks to a protected computer, with unsafe traffic stopped on the way">
      <ellipse cx="236" cy="262" rx="210" ry="24" stroke={LINE} strokeOpacity="0.3" />

      {/* Traffic that gets through. */}
      {[124, 168].map((y, i) => (
        <g key={y}>
          <path d={`M14 ${y}H330C352 ${y} 350 150 372 150`} stroke={TEAL} strokeOpacity="0.35" />
          {[0, 1].map((k) => <Pulse key={k} d={`M14 ${y}H330C352 ${y} 350 150 372 150`} color={TEAL} seconds={3.6} delay={i * 0.9 + k * 1.8} main={i + k === 0} />)}
        </g>
      ))}

      {panes.map((x, i) => (
        <g key={x} strokeLinejoin="round">
          <path d={path(pane(x), true)} fill={PANEL} fillOpacity="0.5" stroke={BLUE} strokeOpacity={0.65 + i * 0.15} />
          <path d={path(pane(x, 6), true)} stroke={BLUE} strokeOpacity="0.3" />
          {[96, 120, 144, 168, 192, 216].map((y) => (
            <path key={y} d={`M${x + 6} ${y}l32-19`} stroke={BLUE} strokeOpacity="0.16" />
          ))}
          <Glow d={path([[x, 68], [x + 44, 42]])} color={BLUE} />
        </g>
      ))}

      {/* Unsafe traffic, each lane ending at the layer that catches it. */}
      {[{ y: 92, to: 112 }, { y: 200, to: 172 }, { y: 222, to: 110 }].map(({ y, to }, i) => (
        <g key={y}>
          <path d={`M14 ${y}H${to}`} stroke={VIOLET} strokeOpacity="0.45" strokeDasharray="3 5" />
          <Pulse d={`M14 ${y}H${to}`} color={VIOLET} seconds={2.8} delay={i} length={14} main={i === 0} />
          <g className="rw-blink" style={timing(2.8, i + 1.4)} stroke={VIOLET} strokeWidth="1.75" strokeLinecap="round">
            <circle cx={to + 8} cy={y} r="8" fill={PANEL} />
            <path d={`M${to + 5} ${y - 3}l6 6m0-6l-6 6`} />
          </g>
        </g>
      ))}

      {/* The shield at the middle layer. */}
      <g className="rw-bob rw-key" style={timing(6)}>
        <path d="M210 98l34 13v30c0 27-15 45-34 55-19-10-34-28-34-55v-30z" fill={PANEL} />
        <Glow d="M210 98l34 13v30c0 27-15 45-34 55-19-10-34-28-34-55v-30z" color={TEAL} width={1.5} />
        <path d="M210 109l24 9v23c0 19-10 33-24 41-14-8-24-22-24-41v-23z" stroke={TEAL} strokeOpacity="0.4" />
        <path d="M198 144l9 10 17-20" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* The protected computer. */}
      <g strokeLinejoin="round">
        <rect x="360" y="108" width="102" height="72" rx="6" fill={PANEL} stroke={INK} strokeOpacity="0.8" />
        <rect x="366" y="114" width="90" height="60" rx="2" stroke={LINE} strokeOpacity="0.6" />
        <path d="M350 184h122l-8 10h-106z" fill={PANEL} stroke={INK} strokeOpacity="0.8" />
        <path d="M374 126h40M374 136h62M374 146h30M374 156h52" stroke={LINE} strokeLinecap="round" strokeWidth="2.5" strokeOpacity="0.7" />
        <circle className="rw-blink" style={timing(2)} cx="444" cy="126" r="3.5" fill={TEAL} />
      </g>
      <ellipse className="rw-blink" style={timing(4)} cx="411" cy="150" rx="66" ry="62" stroke={TEAL} strokeOpacity="0.3" strokeDasharray="4 6" />
    </Drawing>
  );
}
