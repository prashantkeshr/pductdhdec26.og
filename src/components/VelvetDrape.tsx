"use client";

import { useEffect, useRef, useState } from "react";
import { useFestival } from "./Festive";
import { Ornament, Paints, type Kind } from "./Garland";

/** Height drawn above the box's top edge, and how far the rope runs past its sides. */
const ABOVE = 52;
const PAST = 14;

/** What hangs from the box's edge, in turn: thread length, kind and size. */
const HUNG: [number, Kind, number][] = [
  [30, "star", 13], [14, "red", 12], [40, "frost", 11], [20, "star", 10], [34, "lace", 12], [12, "holly", 10],
];

/** The rope: a curl at each corner, a sag to each side and a peak in the middle. */
function rope(w: number) {
  const m = w / 2;
  const curl = Math.min(70, w * 0.18);
  return [
    `M${-PAST} 20C0 20 ${curl * 0.3} 8 ${curl * 0.55} -6`,
    `C${curl} -40 ${curl * 0.05} -48 ${curl * 0.12} -20C${curl * 0.2} 4 ${curl * 0.6} 6 ${curl} 4`,
    `C${w * 0.3} 20 ${w * 0.4} -6 ${m} -30C${w * 0.6} -6 ${w * 0.7} 20 ${w - curl} 4`,
    `C${w - curl * 0.6} 6 ${w - curl * 0.2} 4 ${w - curl * 0.12} -20C${w - curl * 0.05} -48 ${w - curl} -40 ${w - curl * 0.55} -6`,
    `C${w - curl * 0.3} 8 ${w} 20 ${w + PAST} 16`,
  ].join("");
}

/** Red velvet over the top of a box at Christmas, drawn to the box's width. */
export default function VelvetDrape() {
  const christmas = useFestival()?.id === "christmas";
  const box = useRef<HTMLDivElement>(null);
  const [w, setWidth] = useState(0);

  useEffect(() => {
    if (!christmas) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, [christmas]);

  if (!christmas) return null;
  const path = rope(w);
  const count = Math.max(3, Math.floor(w / 100));
  const half = (from: number, to: number) => {
    const span = to - from;
    return `M${from} 0H${to}C${to - span * 0.15} 40 ${from + span * 0.15} 40 ${from} 0Z`;
  };

  return (
    <div ref={box} aria-hidden="true" className="velvet">
      {w > 0 && (
        <svg width={w + PAST * 2} height={ABOVE + 110} viewBox={`${-PAST} ${-ABOVE} ${w + PAST * 2} ${ABOVE + 110}`} fill="none">
          <Paints />
          <defs>
            {/* Ragged edges, so the rope reads as plush. */}
            <filter id="plush" x="-5%" y="-40%" width="110%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="2" seed="7" />
              <feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>

          {[half(0, w / 2), half(w / 2, w)].map((d) => <path key={d} d={d} fill="url(#velvet)" stroke="url(#gilt)" strokeWidth="1.5" />)}
          {[0, w / 2].map((from) => (
            <g key={from} strokeLinecap="round">
              <path d={`M${from + w * 0.03} 5C${from + w * 0.14} 26 ${from + w * 0.36} 26 ${from + w * 0.47} 5`} stroke="#4d0610" strokeOpacity="0.55" strokeWidth="4" />
              <path d={`M${from + w * 0.08} 16C${from + w * 0.18} 34 ${from + w * 0.32} 34 ${from + w * 0.42} 16`} stroke="#ff9096" strokeOpacity="0.3" strokeWidth="2.5" />
            </g>
          ))}

          {Array.from({ length: count }, (_, i) => {
            const [drop, kind, r] = HUNG[i % HUNG.length];
            // Under the cloth's sag, so each thread starts at its hem.
            const x = ((i + 0.5) * w) / count;
            const t = (x % (w / 2)) / (w / 2);
            const hem = 120 * t * (1 - t);
            return (
              <g key={i} transform={`translate(${x} ${hem})`}>
                <g className="garland-hang" style={{ animationDelay: `${-(i * 0.7) % 5}s` }}>
                  <path d={`M0 0V${drop}`} stroke="#c9a45a" strokeWidth="1" />
                  <g transform={`translate(0 ${drop})`}><Ornament kind={kind} r={r} /></g>
                </g>
              </g>
            );
          })}

          <g strokeLinecap="round">
            <g filter="url(#plush)">
              <path d={path} stroke="#8c0b1c" strokeWidth="16" />
              <path d={path} stroke="#c4102c" strokeWidth="9" />
              <path d={path} stroke="#fff" strokeOpacity="0.75" strokeWidth="6" strokeDasharray="1 11" />
              <path d={path} stroke="#ffd98a" strokeWidth="3" strokeDasharray="1 37" />
            </g>
          </g>
        </svg>
      )}
    </div>
  );
}
