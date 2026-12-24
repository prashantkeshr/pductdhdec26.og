import { BLUE, Box, DEEP, Drawing, Glow, INK, LINE, PANEL, Pulse, TEAL, VIOLET, iso, path, timing, type Point } from "./draw";

const at = iso(240, 178);
/** The loop data makes on the device: it starts and ends on the board. */
const loop = path([at(-62, -62, 16), at(62, -62, 16), at(62, 62, 16), at(-62, 62, 16)], true);

const trackers: { node: Point; stop: Point }[] = [
  { node: [44, 62], stop: [133, 108] },
  { node: [34, 196], stop: [112, 180] },
  { node: [436, 54], stop: [350, 107] },
  { node: [448, 204], stop: [368, 185] },
];

/** A device that keeps its data: a loop on the board, a dome over it, and probes that stop outside. */
export default function PrivacyArt() {
  return (
    <Drawing label="Data circulating on a device under a protective dome, with outside trackers stopped at its edge">
      <ellipse cx="240" cy="196" rx="190" ry="84" stroke={LINE} strokeOpacity="0.35" strokeDasharray="2 6" />
      <Box at={at} x={-86} y={-86} w={172} d={172} h={14} stroke={BLUE} />
      {[-44, -22, 0, 22, 44].map((v) => (
        <g key={v} stroke={LINE} strokeOpacity="0.45">
          <path d={path([at(v, -62, 14), at(v, -30, 14), at(v * 0.6, -18, 14)])} />
          <path d={path([at(-62, v, 14), at(-30, v, 14), at(-18, v * 0.6, 14)])} />
        </g>
      ))}
      <Glow d={loop} color={TEAL} strokeOpacity="0.5" />
      {[0, 1, 2].map((i) => <Pulse key={i} d={loop} color={TEAL} seconds={6} delay={i * 2} main={i === 0} />)}

      {/* The vault and its lock, standing on the board. */}
      <Box at={at} x={-30} y={-30} z={14} w={60} d={60} h={26} stroke={VIOLET} />
      <g className="rw-bob rw-key" style={timing(5)}>
        <path d="M226 118v-14a14 14 0 0 1 28 0v14" stroke={INK} strokeWidth="5" strokeOpacity="0.85" />
        <path d="M226 118v-14a14 14 0 0 1 28 0v14" stroke={DEEP} strokeWidth="1.5" />
        <rect x="216" y="116" width="48" height="36" rx="7" fill={PANEL} stroke={INK} strokeWidth="1.25" />
        <rect x="220" y="120" width="40" height="28" rx="4" stroke={TEAL} strokeOpacity="0.55" />
        <circle cx="240" cy="131" r="4.5" fill={TEAL} />
        <path d="M240 134v8" stroke={TEAL} strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* The dome: its rim, meridians and two lines of latitude. */}
      <Glow d="M92 188a148 148 0 0 1 296 0" color={TEAL} />
      <g stroke={TEAL} strokeOpacity="0.28">
        <ellipse cx="240" cy="188" rx="148" ry="62" />
        <path d="M240 40c-58 20-92 80-86 199M240 40c58 20 92 80 86 199M240 40v210" />
        <path d="M112 114c36 30 220 30 256 0M164 62c26 18 126 18 152 0" />
      </g>

      {trackers.map(({ node: [x, y], stop: [sx, sy] }, i) => {
        const angle = Math.atan2(sy - y, sx - x);
        const cross = (along: number, across: number) =>
          [sx + along * Math.cos(angle) - across * Math.sin(angle), sy + along * Math.sin(angle) + across * Math.cos(angle)] as Point;
        return (
          <g key={i}>
            <path d={path([[x, y], [sx, sy]])} stroke={VIOLET} strokeOpacity="0.4" strokeDasharray="3 5" />
            <Pulse d={path([[x, y], [sx, sy]])} color={VIOLET} seconds={3.2} delay={i * 0.8} length={12} main={i === 0} />
            <path className="rw-blink" style={timing(3.2, i * 0.8 + 1.6)} d={path([cross(0, -10), cross(0, 10)])} stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx={x} cy={y} r="13" fill={PANEL} stroke={VIOLET} />
            <circle cx={x} cy={y} r="6" stroke={VIOLET} strokeOpacity="0.6" />
            <circle cx={x} cy={y} r="2" fill={VIOLET} />
          </g>
        );
      })}
    </Drawing>
  );
}
