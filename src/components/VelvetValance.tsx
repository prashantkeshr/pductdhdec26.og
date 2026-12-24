/* Red velvet hung over the top of a box, as over a doorway: swags, side tails and rosettes. */

const SWAG = "M0 0H300V34C262 112 38 112 0 34Z";
const HEM = "M0 34C38 112 262 112 300 34";

/** One solid swag. It stretches to its share of the width. */
function Swag() {
  return (
    <svg viewBox="0 0 300 108" preserveAspectRatio="none" className="valance-swag" fill="none">
      <path d={SWAG} fill="url(#satin)" />
      {/* Folds: a shadow with its lit ridge just below, deeper towards the hem. */}
      {[0, 1, 2, 3].map((k) => {
        const end = 5 + k * 7;
        const dip = 16 + k * 19;
        return (
          <g key={k} strokeLinecap="round">
            <path d={`M0 ${end}C55 ${dip} 245 ${dip} 300 ${end}`} stroke="#3d040c" strokeOpacity="0.6" strokeWidth="7" />
            <path d={`M6 ${end + 6}C60 ${dip + 8} 240 ${dip + 8} 294 ${end + 6}`} stroke="#ff5466" strokeOpacity="0.45" strokeWidth="4" />
            <path d={`M70 ${dip * 0.72 + 9}C120 ${dip * 0.78 + 9} 180 ${dip * 0.78 + 9} 230 ${dip * 0.72 + 9}`} stroke="#ffd0d4" strokeOpacity="0.4" strokeWidth="1.5" />
          </g>
        );
      })}
      {/* Gold fringe and piping along the hem. */}
      <path d={HEM} stroke="#d9a83c" strokeWidth="9" strokeDasharray="1.5 2.5" />
      <path d={HEM} stroke="#ffe9a8" strokeWidth="2.5" />
    </svg>
  );
}

/** The pleated tail at a corner. The right-hand one is the left, mirrored. */
function Tail({ side }: { side: "left" | "right" }) {
  return (
    <svg viewBox="0 0 64 190" preserveAspectRatio="none" className={`valance-tail valance-tail-${side}`} fill="none">
      <path d="M0 0H64L60 92 45 104 42 138 27 150 24 172 0 188Z" fill="url(#pleats)" />
      <path d="M64 0L60 92 45 104 42 138 27 150 24 172 0 188" stroke="#ffe9a8" strokeWidth="2.5" />
      <path d="M15 0L12 178M34 0L32 143M50 0L48 100" stroke="#3d040c" strokeOpacity="0.55" strokeWidth="4" />
      <path d="M22 0L19 166M42 0L40 128" stroke="#ff8a94" strokeOpacity="0.45" strokeWidth="2.5" />
    </svg>
  );
}

/** A gathered knot of the same cloth with a gold button, hiding where swags meet. */
function Rosette({ at }: { at: string }) {
  return (
    <svg viewBox="-20 -20 40 40" className="valance-rosette" style={{ left: at }}>
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse key={i} cy="-11" rx="6.5" ry="8.5" transform={`rotate(${i * 36})`} fill="url(#satin)" stroke="#ff8a94" strokeOpacity="0.45" />
      ))}
      <circle r="8" fill="#d9a83c" />
      <circle r="5" fill="#ffe9a8" />
      <path d="M0-4L1.2-1.2 4 0 1.2 1.2 0 4-1.2 1.2-4 0-1.2-1.2Z" fill="#8c0b1c" />
    </svg>
  );
}

export default function VelvetValance() {
  return (
    <div aria-hidden="true" className="valance">
      <svg width="0" height="0" className="absolute">
        <defs>
          {/* Bands of light and dark across the width, which is what makes velvet shine. */}
          <linearGradient id="satin" x1="0" y1="0" x2="1" y2="0">
            {["#5c0511", "#b50d28", "#e8213c", "#9c0a20", "#c8102e", "#f0334c", "#a30b23", "#5c0511"].map((c, i) => (
              <stop key={i} offset={i / 7} stopColor={c} />
            ))}
          </linearGradient>
          <linearGradient id="pleats" x1="0" y1="0" x2="1" y2="0">
            {["#6e0814", "#d3142f", "#7d0917", "#e0203a", "#8a0a1b", "#c4102c"].map((c, i) => (
              <stop key={i} offset={i / 5} stopColor={c} />
            ))}
          </linearGradient>
        </defs>
      </svg>
      <div className="valance-swags">
        <Swag />
        <Swag />
        <span className="valance-wide"><Swag /></span>
        <span className="valance-shine" />
      </div>
      <span className="valance-rail" />
      <Tail side="left" />
      <Tail side="right" />
      <Rosette at="0%" />
      <span className="valance-narrow"><Rosette at="50%" /></span>
      <span className="valance-wide"><Rosette at="33.333%" /><Rosette at="66.667%" /></span>
      <Rosette at="100%" />
    </div>
  );
}
