/* A short red velvet cloth hung over the top of a box, shaded to look like real fabric. */

const HEM = "M0 30C50 100 250 100 300 30";
const CLOTH = `M0 0H300V30C250 100 50 100 0 30Z`;

/** One draped scallop. Soft, blurred shadows and highlights make the folds. */
function Swag({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 300 92" preserveAspectRatio="none" className="wd-swag" fill="none">
      <clipPath id={id}><path d={CLOTH} /></clipPath>
      <path d={CLOTH} fill="url(#wd-velvet)" />
      <g clipPath={`url(#${id})`} strokeLinecap="round">
        <g filter="url(#wd-soft)">
          {/* Valleys of the folds. */}
          <path d="M0 6C60 30 240 30 300 6" stroke="#2a0106" strokeOpacity="0.8" strokeWidth="9" />
          <path d="M0 17C55 58 245 58 300 17" stroke="#2a0106" strokeOpacity="0.75" strokeWidth="10" />
          <path d="M8 30C65 86 235 86 292 30" stroke="#2a0106" strokeOpacity="0.55" strokeWidth="7" />
          {/* Ridges catching the light. */}
          <path d="M30 24C90 46 210 46 270 24" stroke="#ff3d52" strokeOpacity="0.75" strokeWidth="7" />
          <path d="M45 48C100 74 200 74 255 48" stroke="#ff5567" strokeOpacity="0.65" strokeWidth="6" />
          {/* The cloth bunched where it is gathered. */}
          <path d="M0 0C14 20 30 30 56 36M0 0C8 30 18 42 34 52M300 0C286 20 270 30 244 36M300 0C292 30 282 42 266 52" stroke="#2a0106" strokeOpacity="0.65" strokeWidth="6" />
        </g>
        <path d="M80 62C120 76 180 76 220 62" stroke="#ffc4ca" strokeOpacity="0.3" strokeWidth="1.5" />
      </g>
      <path d={HEM} stroke="#8a6318" strokeWidth="7" strokeDasharray="1.2 1.8" />
      <path d={HEM} stroke="#e9c465" strokeWidth="2" />
    </svg>
  );
}

/** The short tail that falls at a corner. The right one is the left, mirrored. */
function Tail({ side }: { side: "left" | "right" }) {
  return (
    <svg viewBox="0 0 60 120" className={`wd-tail wd-${side}`} fill="none">
      <clipPath id={`wd-tail-${side}`}><path d="M0 0H56L52 62 40 70 36 90 22 96 18 112 0 120Z" /></clipPath>
      <path d="M0 0H56L52 62 40 70 36 90 22 96 18 112 0 120Z" fill="url(#wd-velvet)" />
      <g clipPath={`url(#wd-tail-${side})`} filter="url(#wd-soft)">
        <path d="M14 0L10 120M34 0L31 100M50 0L48 70" stroke="#2a0106" strokeOpacity="0.75" strokeWidth="8" />
        <path d="M4 0L2 120M24 0L21 104M43 0L41 76" stroke="#ff4456" strokeOpacity="0.6" strokeWidth="5" />
      </g>
      <path d="M56 0L52 62 40 70 36 90 22 96 18 112 0 120" stroke="#e9c465" strokeWidth="2" />
    </svg>
  );
}

/** A knot of the same cloth with a gold band, where two scallops meet. */
function Knot({ at, className = "" }: { at: string; className?: string }) {
  return (
    <svg viewBox="-22 -18 44 52" className={`wd-knot ${className}`} style={{ left: at }} fill="none">
      <path d="M-7 6L-14 32-2 26ZM7 6L14 32 2 26Z" fill="url(#wd-velvet)" />
      <path d="M-18-6C-10-16 10-16 18-6 20 6 8 14 0 14S-20 6-18-6Z" fill="url(#wd-velvet)" />
      <path d="M-13-7C-6-2-6 6-9 9M13-7C6-2 6 6 9 9" stroke="#2a0106" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
      <path d="M-11-9C-4-13 4-13 11-9" stroke="#ff5567" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" />
      <rect x="-4" y="-14" width="8" height="28" rx="3" fill="url(#wd-gold)" />
    </svg>
  );
}

export default function WindowDressing() {
  return (
    <div aria-hidden="true" className="wd">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="wd-velvet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a0410" />
            <stop offset="0.45" stopColor="#b80c26" />
            <stop offset="0.75" stopColor="#99081f" />
            <stop offset="1" stopColor="#5a0410" />
          </linearGradient>
          <linearGradient id="wd-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a6318" />
            <stop offset="0.45" stopColor="#ffe9a8" />
            <stop offset="1" stopColor="#8a6318" />
          </linearGradient>
          <filter id="wd-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
        </defs>
      </svg>
      <div className="wd-swags">
        <Swag id="wd-a" />
        <Swag id="wd-b" />
        <span className="wd-third"><Swag id="wd-c" /></span>
      </div>
      <span className="wd-rail" />
      <Tail side="left" />
      <Tail side="right" />
      <Knot at="0%" />
      <Knot at="50%" className="wd-narrow" />
      <Knot at="33.333%" className="wd-third" />
      <Knot at="66.667%" className="wd-third" />
      <Knot at="100%" />
    </div>
  );
}
