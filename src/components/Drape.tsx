"use client";

import { useFestival } from "./Festive";

/** One scallop of cloth, with the gather on its left edge and what hangs from it. */
function Swag({ index }: { index: number }) {
  const star = index % 2 === 1;
  return (
    <svg viewBox="-24 0 224 104" className="drape-swag" fill="none">
      {/* The valance and its folds. */}
      <path d="M0 0H200V10C168 62 32 62 0 10Z" fill="url(#velvet)" />
      <path d="M6 9C45 40 155 40 194 9M14 8C55 28 145 28 186 8" stroke="#5d0712" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 12C52 46 148 46 190 12" stroke="#ff8a8f" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
      <path d="M0 10C32 62 168 62 200 10" stroke="url(#gilt)" strokeWidth="3" />
      {/* Ornament on its thread. */}
      <g className="drape-hang" style={{ animationDelay: `${-index * 0.7}s` }}>
        <path d={star ? "M0 8V62" : "M0 8V68"} stroke="#d9b25a" strokeWidth="1" />
        {star ? (
          <path d="M0 58l4.4 9.2 10 1.2-7.4 6.9 2 9.9L0 80.3l-9 4.9 2-9.9-7.4-6.9 10-1.2Z" fill="url(#gilt)" />
        ) : (
          <>
            <rect x="-4" y="65" width="8" height="6" rx="1" fill="url(#gilt)" />
            <circle cy="83" r="13" fill={index % 4 === 0 ? "url(#bauble-red)" : "url(#bauble-green)"} />
            <path d="M-12 80C-4 86 4 86 12 80" stroke="url(#gilt)" strokeWidth="2" />
          </>
        )}
      </g>
      {/* Pine sprig, berries and knot hiding the gather. */}
      <path d="M-2 10l-20 8m20-8l-18 17m18-17l20 8m-20-8l18 17M-12 14l-6-1m7 6l-1 7M12 14l6-1m-7 6l1 7" stroke="#1f7a4d" strokeWidth="3" strokeLinecap="round" />
      <circle cy="10" r="7" fill="url(#gilt)" />
      <circle cx="-5" cy="17" r="3.5" fill="#e0243a" />
      <circle cx="4" cy="19" r="3.5" fill="#e0243a" />
    </svg>
  );
}

/** Red cloth hung across the top of a box at Christmas. Extra scallops are clipped. */
export default function Drape({ className = "" }: { className?: string }) {
  if (useFestival()?.id !== "christmas") return null;
  return (
    <div aria-hidden="true" className={`drape ${className}`}>
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="velvet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7d0a17" />
            <stop offset="0.55" stopColor="#c8102e" />
            <stop offset="1" stopColor="#8c0b1c" />
          </linearGradient>
          <linearGradient id="gilt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe9a8" />
            <stop offset="0.5" stopColor="#d9a83c" />
            <stop offset="1" stopColor="#f4d57e" />
          </linearGradient>
          <radialGradient id="bauble-red" cx="0.35" cy="0.3" r="0.75">
            <stop offset="0" stopColor="#ff9a9f" />
            <stop offset="0.35" stopColor="#d3192f" />
            <stop offset="1" stopColor="#5d0712" />
          </radialGradient>
          <radialGradient id="bauble-green" cx="0.35" cy="0.3" r="0.75">
            <stop offset="0" stopColor="#9ff0c6" />
            <stop offset="0.35" stopColor="#168a58" />
            <stop offset="1" stopColor="#06402a" />
          </radialGradient>
        </defs>
      </svg>
      {Array.from({ length: 12 }, (_, i) => <Swag key={i} index={i} />)}
    </div>
  );
}
