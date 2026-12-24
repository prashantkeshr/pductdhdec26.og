import { BLUE, Box, Drawing, Glow, INK, LINE, PANEL, TEAL, VIOLET, n, path, timing, type Point } from "./draw";

/** Tooth size shared by every gear, so they mesh. */
const MODULE = 6;

function teeth(count: number) {
  const pitch = (count * MODULE) / 2;
  const points: Point[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i * 2 * Math.PI) / count;
    const step = (2 * Math.PI) / count;
    for (const [offset, r] of [[-0.3, pitch - 6], [-0.16, pitch + 5], [0.16, pitch + 5], [0.3, pitch - 6]]) {
      points.push([r * Math.cos(a + offset * step), r * Math.sin(a + offset * step)]);
    }
  }
  return path(points, true);
}

interface Wheel { count: number; x: number; y: number; phase: number }

/** Places a gear against another at `towards` radians, turned so its gap meets the other's tooth. */
function mesh(a: Wheel, count: number, towards: number): Wheel {
  const distance = ((a.count + count) * MODULE) / 2;
  const turn = 2 * Math.PI;
  const offset = ((((towards - a.phase) * a.count) / turn) % 1 + 1) % 1;
  return {
    count,
    x: a.x + distance * Math.cos(towards),
    y: a.y + distance * Math.sin(towards),
    phase: towards + Math.PI - ((0.5 - offset) * turn) / count,
  };
}

const drive: Wheel = { count: 24, x: 100, y: 104, phase: 0 };
const idler = mesh(drive, 14, 0.42);
const driven = mesh(idler, 18, -0.55);
const gears = [
  { ...drive, color: BLUE, turn: 1 },
  { ...idler, color: VIOLET, turn: -1 },
  { ...driven, color: TEAL, turn: 1 },
];

/** A meshed gear train, a press on a slider and a belt carrying parts past it. */
export default function AutomationArt() {
  return (
    <Drawing label="A gear train driving a press above a conveyor belt that carries parts">
      <g stroke={LINE} strokeOpacity="0.3">
        <path d="M24 104H290M100 20v168" strokeDasharray="10 4 2 4" />
        <circle cx={drive.x} cy={drive.y} r="90" strokeDasharray="2 6" />
      </g>

      {gears.map((g) => {
        const r = (g.count * MODULE) / 2;
        return (
          <g key={g.count} transform={`translate(${n(g.x)} ${n(g.y)})`}>
            {/* One revolution takes as long as the gear has teeth, so the teeth stay in step. */}
            <g className={g.turn === 1 ? "rw-spin" : "rw-spin rw-reverse"} style={timing(g.count * 0.6)}>
              <g transform={`rotate(${n((g.phase * 180) / Math.PI)})`}>
                <path d={teeth(g.count)} fill={PANEL} />
                <Glow d={teeth(g.count)} color={g.color} />
                <circle r={r - 13} stroke={g.color} strokeOpacity="0.45" />
                {[0, 72, 144, 216, 288].map((a) => (
                  <path key={a} transform={`rotate(${a})`} d={`M12 -4L${r - 14} -3V3L12 4`} stroke={g.color} strokeOpacity="0.6" />
                ))}
                <circle r="11" stroke={INK} strokeOpacity="0.8" />
                <path d="M-4 -4h8v8h-8z" stroke={INK} strokeOpacity="0.8" />
              </g>
            </g>
          </g>
        );
      })}

      {/* Press: a fixed head, two guides and a ram that comes down on the belt. */}
      <g strokeLinejoin="round">
        <rect x="340" y="32" width="112" height="30" rx="5" fill={PANEL} stroke={INK} strokeOpacity="0.8" />
        <path d="M352 62v132M440 62v132" stroke={INK} strokeOpacity="0.55" strokeWidth="4" />
        <circle className="rw-blink" style={timing(3)} cx="436" cy="47" r="4" fill={TEAL} />
        <path d="M354 47h52" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
        <g className="rw-press rw-key" style={timing(3)}>
          <rect x="385" y="60" width="22" height="62" fill={PANEL} stroke={LINE} />
          <path d="M391 62v58M401 62v58" stroke={LINE} strokeOpacity="0.5" />
          <rect x="346" y="120" width="100" height="18" rx="4" fill={PANEL} stroke={VIOLET} />
          <path d="M372 138h48l-8 12h-32z" fill={PANEL} stroke={VIOLET} />
        </g>
      </g>

      {/* Belt, with parts that advance one station per stroke of the press. */}
      <svg x="28" y="180" width="424" height="50" viewBox="28 180 424 50">
        <g className="rw-convey rw-key" style={timing(3)}>
          {[-70, 34, 138, 242, 346, 450].map((x) => (
            <g key={x}>
              <Box at={(a, b, c = 0) => [x + 40 + a - b * 0.6, 227 - b * 0.4 - c]} x={0} y={0} w={32} d={20} h={22} stroke={TEAL} />
              <path d={`M${x + 48} 216h16`} stroke={TEAL} strokeLinecap="round" />
            </g>
          ))}
        </g>
      </svg>
      <rect x="24" y="228" width="432" height="34" rx="17" fill={PANEL} stroke={INK} strokeOpacity="0.8" />
      <path className="rw-belt" d="M42 233H438" stroke={LINE} strokeWidth="5" strokeDasharray="3 11" style={timing(0.75)} />
      {[42, 108, 174, 240, 306, 372, 438].map((x) => (
        <g key={x} transform={`translate(${x} 245)`}>
          <g className="rw-spin" style={timing(2.4)} stroke={BLUE}>
            <circle r="11" />
            <path d="M-11 0H11M0 -11V11" strokeOpacity="0.55" />
            <circle r="3" fill={PANEL} />
          </g>
        </g>
      ))}
      <path d="M60 262v28M420 262v28M36 290h408M60 280l60-18M420 280l-60-18" stroke={LINE} strokeOpacity="0.7" />
    </Drawing>
  );
}
