import { BLUE, DEEP, Drawing, Glow, INK, LINE, PANEL, Pulse, TEAL, VIOLET, timing } from "./draw";

const orbits = [
  { rx: 196, ry: 62, tilt: -16, color: TEAL, seconds: 9 },
  { rx: 156, ry: 96, tilt: 28, color: VIOLET, seconds: 13 },
];
/** The half of an orbit behind the planet, or the half in front. */
const half = (rx: number, ry: number, front: boolean) => `M${-rx} 0A${rx} ${ry} 0 0 ${front ? 0 : 1} ${rx} 0`;

const stars = [
  [24, 34], [70, 82], [112, 26], [160, 58], [208, 18], [392, 30], [436, 72], [458, 148], [32, 156],
  [54, 232], [118, 274], [420, 262], [456, 214], [350, 16], [14, 96], [268, 284],
];

/** A globe inside two orbits, a satellite with its panels out and a ground station talking to it. */
export default function SpaceArt() {
  return (
    <Drawing label="Satellites circling a planet and exchanging signals with a ground station">
      <defs>
        <radialGradient id="rw-planet" cx="0.32" cy="0.28" r="0.85">
          <stop offset="0" style={{ stopColor: BLUE, stopOpacity: 0.55 }} />
          <stop offset="0.6" style={{ stopColor: VIOLET, stopOpacity: 0.18 }} />
          <stop offset="1" style={{ stopColor: DEEP, stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id="rw-air">
          <stop offset="0.72" style={{ stopColor: TEAL, stopOpacity: 0.3 }} />
          <stop offset="1" style={{ stopColor: TEAL, stopOpacity: 0 }} />
        </radialGradient>
      </defs>

      {stars.map(([x, y], i) => (
        <circle key={i} className="rw-blink" style={timing(3 + (i % 4), i * 0.7)} cx={x} cy={y} r={i % 3 === 0 ? 1.6 : 1} fill={INK} fillOpacity="0.7" />
      ))}

      {orbits.map((o) => (
        <g key={o.rx} transform={`translate(240 156) rotate(${o.tilt})`}>
          <path d={half(o.rx, o.ry, false)} stroke={o.color} strokeOpacity="0.3" strokeDasharray="3 5" />
        </g>
      ))}

      {/* The planet: air, body, meridians and parallels. */}
      <circle cx="240" cy="156" r="118" fill="url(#rw-air)" />
      <circle cx="240" cy="156" r="88" fill={PANEL} />
      <circle cx="240" cy="156" r="88" fill="url(#rw-planet)" />
      <g stroke={BLUE} strokeOpacity="0.5">
        {[22, 50, 74].map((rx) => <ellipse key={rx} cx="240" cy="156" rx={rx} ry="88" />)}
        <path d="M240 68v176" />
        {[-58, -30, 0, 30, 58].map((dy) => {
          const w = Math.round(Math.sqrt(88 * 88 - dy * dy) * 100) / 100;
          return <path key={dy} d={`M${240 - w} ${156 + dy}Q240 ${156 + dy + 22} ${240 + w} ${156 + dy}`} />;
        })}
      </g>
      <Glow d="M178 94a88 88 0 0 0 0 124" color={TEAL} width={1.5} />
      <circle cx="240" cy="156" r="88" stroke={TEAL} strokeOpacity="0.55" />

      {orbits.map((o, i) => (
        <g key={o.rx} transform={`translate(240 156) rotate(${o.tilt})`}>
          <Glow d={half(o.rx, o.ry, true)} color={o.color} />
          {/* The whole ellipse, so the spark passes behind and then in front. */}
          <Pulse d={`${half(o.rx, o.ry, true)}A${o.rx} ${o.ry} 0 0 0 ${-o.rx} 0`} color={o.color} seconds={o.seconds} delay={i * 4 + 2} length={5} width={5} main />
        </g>
      ))}

      {/* Satellite. */}
      <g transform="translate(372 80) rotate(-18)">
        <g className="rw-bob rw-key" style={timing(7)} strokeLinejoin="round">
          {[-66, 22].map((x) => (
            <g key={x}>
              <rect x={x} y="-14" width="44" height="28" fill={PANEL} stroke={BLUE} />
              <rect x={x} y="-14" width="44" height="28" fill={BLUE} fillOpacity="0.22" />
              <path d={`M${x + 11} -14v28M${x + 22} -14v28M${x + 33} -14v28M${x} 0h44`} stroke={BLUE} strokeOpacity="0.8" />
            </g>
          ))}
          <path d="M-22 0h8M14 0h8" stroke={INK} strokeWidth="2" />
          <rect x="-14" y="-16" width="28" height="32" rx="3" fill={PANEL} stroke={INK} />
          <path d="M-8 -8h16M-8 0h16" stroke={VIOLET} strokeWidth="2" strokeLinecap="round" />
          <path d="M-10 16q10 14 20 0M0 23v8" stroke={INK} />
          <circle className="rw-blink" style={timing(1.6)} cx="0" cy="31" r="2.5" fill={TEAL} />
        </g>
      </g>

      {/* Ground station on a rise below, and its two-way link. */}
      <path d="M0 286q62-34 150 4" stroke={LINE} strokeOpacity="0.8" />
      <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
        <path d="M58 272l10-24 10 24M62 262h12" />
        <g transform="translate(68 244) rotate(-32)">
          <path d="M-24 -10Q0 24 24 -10Z" fill={PANEL} />
          <path d="M-24 -10L0 -26 24 -10M0 7v-33" strokeOpacity="0.7" />
          <circle cy="-26" r="2.5" fill={TEAL} stroke="none" />
        </g>
      </g>
      <path d="M58 218C110 120 250 50 346 76" stroke={TEAL} strokeOpacity="0.35" strokeDasharray="2 6" />
      <Pulse d="M58 218C110 120 250 50 346 76" color={TEAL} seconds={3} length={9} />
      <Pulse d="M346 76C250 50 110 120 58 218" color={VIOLET} seconds={4} delay={2} length={9} />
    </Drawing>
  );
}
