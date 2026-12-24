"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useMediaQuery } from "@/lib/mediaQuery";
import { nearestMiddle } from "@/lib/nearest";
import { products } from "@/lib/products";
import { researchAreas, type ResearchArea } from "@/lib/research";
import AutomationArt from "./research/AutomationArt";
import CyberArt from "./research/CyberArt";
import PrivacyArt from "./research/PrivacyArt";
import RoboticsArt from "./research/RoboticsArt";
import SpaceArt from "./research/SpaceArt";
import WirelessArt from "./research/WirelessArt";
import SectionHeading from "./SectionHeading";

/** The drawing of each area and its place on the wall; `wide` sets it beside the text. */
const wall: Record<ResearchArea["id"], { Art: ComponentType; span: string; wide?: "left" | "right" }> = {
  privacy: { Art: PrivacyArt, span: "lg:col-span-5" },
  security: { Art: CyberArt, span: "lg:col-span-7" },
  wireless: { Art: WirelessArt, span: "lg:col-span-12", wide: "left" },
  automation: { Art: AutomationArt, span: "lg:col-span-7" },
  "robotics-ai": { Art: RoboticsArt, span: "lg:col-span-5" },
  space: { Art: SpaceArt, span: "lg:col-span-12", wide: "right" },
};

/** Small or touch screens, where one drawing moves at a time. The same query is in globals.css. */
const LITE = "(max-width: 639px), (pointer: coarse)";

/** The id of the area whose drawing is nearest the middle of the screen, followed only while `on`. */
function useNearestDrawing(on: boolean) {
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    if (!on) return;
    let frame = 0;
    const look = () => {
      frame = 0;
      const drawings = Array.from(document.querySelectorAll<HTMLElement>("[data-drawing]"));
      const nearest = nearestMiddle(drawings.map((d) => d.getBoundingClientRect()), window.innerHeight);
      setId(nearest === null ? null : drawings[nearest].dataset.drawing!);
    };
    const soon = () => { frame ||= requestAnimationFrame(look); };
    soon();
    window.addEventListener("scroll", soon, { passive: true });
    window.addEventListener("resize", soon);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", soon);
      window.removeEventListener("resize", soon);
    };
  }, [on]);

  return id;
}

function ResearchCard({ area, paused, only }: {
  area: ResearchArea;
  paused: boolean;
  /** Set where one drawing moves at a time: whether it is this one. */
  only?: boolean;
}) {
  const { Art, span, wide } = wall[area.id];
  const frame = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <article aria-labelledby={`research-${area.id}`}
      className={`min-w-0 gap-5 rounded-2xl border border-outline-variant bg-surface-mid p-3 sm:p-4 ${span} ${wide ? "grid lg:grid-cols-12 lg:items-center lg:gap-8" : "flex flex-col"}`}>
      <div ref={frame} data-drawing={area.id} data-running={(onScreen && only !== false && !paused) || undefined}
        className={`rw-art ${wide ? `lg:col-span-7 ${wide === "right" ? "lg:order-last" : ""}` : "flex flex-1 flex-col justify-center"}`}>
        <Art />
      </div>
      <div className={`flex min-w-0 flex-col gap-3 px-2 pb-2 sm:px-3 ${wide ? "lg:col-span-5 lg:py-4" : ""}`}>
        <h3 id={`research-${area.id}`} className="text-balance font-headline text-title-lg text-on-surface sm:text-headline-md">{area.title}</h3>
        <p className="text-pretty text-body-md text-on-surface-variant">{area.body}</p>
        {area.advice && (
          <div className="rounded-lg border border-outline-variant bg-surface-lowest/70 p-4">
            <h4 className="text-label-lg font-semibold text-on-surface">Stay safe online</h4>
            <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-4 text-body-md text-on-surface-variant marker:text-tertiary">
              {area.advice.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </div>
        )}
        {area.related.length > 0 && (
          <ul aria-label={`Products related to ${area.title.toLowerCase()}`} className="flex flex-wrap gap-2 pt-1">
            {area.related.map((slug) => (
              <li key={slug}>
                <Link href={`/products/${slug}/`}
                  className="inline-flex min-h-8 items-center rounded-lg border border-outline-variant px-3 text-label-sm font-semibold text-on-surface hover:border-secondary active:border-secondary">
                  {products.find((p) => p.slug === slug)!.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function Research() {
  const [paused, setPaused] = useState(false);
  const lite = useMediaQuery(LITE);
  const nearest = useNearestDrawing(lite);
  return (
    <section id="research" className="scroll-mt-16 border-y border-outline-variant bg-surface-low">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading title="Research and technology">
            Six areas we focus on. They are directions we are exploring, not finished results.
          </SectionHeading>
          <button type="button" onClick={() => setPaused((p) => !p)}
            className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border border-outline-variant px-3 text-label-sm font-semibold text-on-surface hover:border-secondary motion-reduce:hidden">
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            {paused ? "Play illustrations" : "Pause illustrations"}
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {researchAreas.map((area) => (
            <ResearchCard key={area.id} area={area} paused={paused} only={lite ? area.id === nearest : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
