"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { products } from "@/lib/products";
import { SCREENS, settleWithin } from "@/lib/screens";
import AppIcon from "./AppIcon";
import DeviceFrames from "./DeviceFrames";

const slides = SCREENS.map((s) => ({ ...s, product: products.find((p) => p.slug === s.slug)! }));

/** False while the element is scrolled out of view. */
function useOnScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return [ref, onScreen] as const;
}

/** A laptop and a phone showing real screens of the apps in turn, with the controls under them. */
export default function HeroDevices() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  // Holds the screen still while a mouse or keyboard focus is on the app icons.
  const [held, setHeld] = useState(false);
  // Screens up to the one after the current are loaded; the server sends only the first.
  const [loaded, setLoaded] = useState(1);
  const [ref, onScreen] = useOnScreen();
  const slide = slides[current];

  const load = (i: number) => setLoaded((n) => Math.max(n, Math.min(i + 1, slides.length)));
  useEffect(() => load(current + 1), [current]);

  /** The last screen asked for, so a slow one cannot override a later choice. */
  const wanted = useRef(0);
  /** Changes screen once both pictures are ready, so the crossfade never runs to a blank display. */
  const show = (i: number) => {
    wanted.current = i;
    load(i);
    const decoded = Promise.all([slides[i].desktop, slides[i].mobile].map((src) => {
      const image = new Image();
      image.src = src;
      return image.decode();
    }));
    settleWithin(decoded, 3000).then(() => { if (wanted.current === i) setCurrent(i); });
  };

  return (
    <div ref={ref} data-paused={paused || !onScreen || undefined} className="hero-devices flex min-w-0 flex-col gap-6">
      <DeviceFrames screens={slides.slice(0, loaded)} current={current} />

      <div className="mx-auto flex w-full max-w-[560px] flex-col gap-1 rounded-2xl border border-outline-variant bg-surface-mid p-2">
        <div className="flex items-center justify-between gap-1">
          <div role="group" aria-label="Choose the app on screen" className="flex min-w-0 flex-1 justify-between sm:justify-start sm:gap-2"
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }}
            onPointerLeave={() => setHeld(false)}
            onFocus={(e) => { if (e.target.matches(":focus-visible")) setHeld(true); }}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}>
            {slides.map((s, i) => (
              <button key={s.slug} type="button" aria-label={`Show ${s.name}`} aria-pressed={i === current} onClick={() => show(i)}
                className="screen-pick relative flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-xl p-0.5 sm:p-1">
                <AppIcon product={s.product} size={32} />
                <span aria-hidden="true" className="screen-track">
                  {/* The fill is the timer: it stops whenever its animation is paused. */}
                  {i === current && (
                    <span className="screen-fill" style={held ? { animationPlayState: "paused" } : undefined}
                      onAnimationEnd={() => show((current + 1) % slides.length)} />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-outline-variant text-on-surface hover:border-secondary motion-reduce:hidden">
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        </div>
        <Link href={`/products/${slide.slug}/`}
          className="flex items-center justify-between gap-3 rounded-xl border-t border-outline-variant px-2 pb-1 pt-2 text-label-sm text-on-surface-variant hover:text-on-surface">
          <span className="line-clamp-2 min-w-0"><span className="font-semibold text-on-surface">{slide.name}</span>. {slide.product.tagline}</span>
          <ArrowRight size={14} aria-hidden="true" className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}
