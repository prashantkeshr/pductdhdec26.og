import { BLUE, Box, DEEP, Drawing, Glow, INK, LINE, PANEL, Pulse, TEAL, VIOLET, iso, timing, type Point } from "./draw";

/** A network drawn as layers of nodes, set back behind the arm. */
const layers: Point[][] = [[276, 3], [330, 5], [384, 5], [438, 2]].map(([x, count]) =>
  Array.from({ length: count }, (_, i) => [x, 110 + (i - (count - 1) / 2) * 36] as Point),
);
const edges = layers.slice(1).flatMap((layer, l) =>
  layers[l].flatMap((from) => layer.map((to) => `M${from[0]} ${from[1]}L${to[0]} ${to[1]}`)),
);
/** A few routes through it, lit in turn. */
const routes = [[0, 1, 2, 0], [1, 3, 1, 1], [2, 2, 3, 0]].map((picks) =>
  `M${picks.map((node, layer) => layers[layer][node].join(" ")).join("L")}`,
);

/** A tapered limb from the joint at the origin to one `length` to the right. */
function Link({ length, from, to }: { length: number; from: number; to: number }) {
  return (
    <g strokeLinejoin="round">
      <path d={`M0 ${-from}L${length} ${-to}V${to}L0 ${from}Z`} fill={PANEL} stroke={INK} strokeOpacity="0.85" />
      <path d={`M18 0H${length - 16}`} stroke={TEAL} strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
      <path d={`M14 ${-from * 0.55}L${length - 14} ${-to * 0.55}`} stroke={LINE} strokeOpacity="0.6" />
    </g>
  );
}

function Joint({ r }: { r: number }) {
  return (
    <g>
      <circle r={r} fill={PANEL} stroke={INK} strokeOpacity="0.85" />
      <circle r={r * 0.62} stroke={VIOLET} />
      <circle r={r * 0.22} fill={VIOLET} />
      {[45, 135, 225, 315].map((a) => <circle key={a} transform={`rotate(${a})`} cx={r * 0.8} r="1.2" fill={LINE} />)}
    </g>
  );
}

const floor = iso(112, 250);

/** A jointed arm working over a part, with the network that would guide it behind. */
export default function RoboticsArt() {
  return (
    <Drawing label="A jointed robot arm reaching for a part, in front of a diagram of a neural network">
      <g>
        {edges.map((d) => <path key={d} d={d} stroke={BLUE} strokeOpacity="0.25" />)}
        {routes.map((d, i) => <Pulse key={d} d={d} color={TEAL} seconds={3.6} delay={i * 1.2} length={12} width={2} main={i === 0} />)}
        {layers.flat().map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="8" fill={DEEP} stroke={BLUE} />
            <circle className="rw-blink" style={timing(3, ((x + y) % 30) / 10)} cx={x} cy={y} r="3" fill={TEAL} />
          </g>
        ))}
      </g>

      <ellipse cx="112" cy="266" rx="92" ry="22" stroke={LINE} strokeOpacity="0.45" strokeDasharray="3 5" />
      <Box at={floor} x={-32} y={-32} w={64} d={64} h={16} stroke={BLUE} />
      <path d="M90 244l6-36h32l6 36z" fill={PANEL} stroke={INK} strokeOpacity="0.85" />

      {/* Shoulder, elbow and wrist turn about their own joints, nested as on a real arm. */}
      <g transform="translate(112 206)">
        <g className="rw-shoulder rw-key" style={timing(7)}>
          <g transform="rotate(-72)">
            <path d="M0 -16h-26v32h26" fill={PANEL} stroke={LINE} />
            <Link length={108} from={17} to={12} />
            <g transform="translate(108 0)">
              <g className="rw-elbow rw-key" style={timing(7)}>
                <g transform="rotate(78)">
                  <Link length={92} from={12} to={8} />
                  <g transform="translate(92 0)">
                    <g className="rw-wrist" style={timing(7)}>
                      <g transform="rotate(62)">
                        <path d="M0 -6h26v12H0z" fill={PANEL} stroke={INK} strokeOpacity="0.85" />
                        <path d="M26 -14h6v28h-6z" fill={PANEL} stroke={INK} strokeOpacity="0.85" />
                        <Glow d="M32 -12h16l6 5M32 12h16l6-5" color={TEAL} width={2} />
                        <Joint r={9} />
                      </g>
                    </g>
                  </g>
                  <Joint r={13} />
                </g>
              </g>
            </g>
            <Joint r={18} />
          </g>
        </g>
      </g>

      {/* The part and the camera's view of it. */}
      <Box at={iso(254, 252)} x={-14} y={-14} w={28} d={28} h={22} stroke={TEAL} />
      <path d="M220 228v-12h12M276 216h12v12M288 262v12h-12M232 274h-12v-12" stroke={VIOLET} strokeWidth="1.5" strokeLinecap="round" />
      <path className="rw-scan" style={timing(3.5)} d="M222 224h64" stroke={VIOLET} strokeOpacity="0.7" />
    </Drawing>
  );
}
