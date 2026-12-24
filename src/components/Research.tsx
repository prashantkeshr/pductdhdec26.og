"use client";

import { Fragment, useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { Pause, Play, Plus } from "lucide-react";
import { nearestMiddle } from "@/lib/nearest";
import { products } from "@/lib/products";
import { researchAreas, type ResearchArea } from "@/lib/research";
import PeerArt from "./research/PeerArt";
import AutomationArt from "./research/AutomationArt";
import CyberArt from "./research/CyberArt";
import PrivacyArt from "./research/PrivacyArt";
import RoboticsArt from "./research/RoboticsArt";
import SpaceArt from "./research/SpaceArt";
import WirelessArt from "./research/WirelessArt";
import SectionHeading from "./SectionHeading";

/** The drawing of each area and its place on the wall; `wide` sets it beside the text. */
const wall: Record<ResearchArea["id"], { Art: ComponentType; span: string; wide?: "left" | "right" }> = {
  privacy: { Art: PrivacyArt, span: "lg:col-span-6" },
  security: { Art: CyberArt, span: "lg:col-span-12", wide: "right" },
  wireless: { Art: WirelessArt, span: "lg:col-span-12", wide: "left" },
  automation: { Art: AutomationArt, span: "lg:col-span-7" },
  "robotics-ai": { Art: RoboticsArt, span: "lg:col-span-5" },
  space: { Art: SpaceArt, span: "lg:col-span-12", wide: "right" },
};

/** The id of the area whose drawing is nearest the middle of the screen, or null while the page is
    scrolling. Only that drawing moves, and only at rest: moving drawings make scrolling stutter. */
function useNearestDrawing() {
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;
    const look = () => {
      const drawings = Array.from(document.querySelectorAll<HTMLElement>("[data-drawing]"));
      const nearest = nearestMiddle(drawings.map((d) => d.getBoundingClientRect()), window.innerHeight);
      setId(nearest === null ? null : drawings[nearest].dataset.drawing!);
    };
    const wait = () => {
      setId(null);
      clearTimeout(timer);
      timer = window.setTimeout(look, 160);
    };
    look();
    window.addEventListener("scroll", wait, { passive: true });
    window.addEventListener("resize", wait);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", wait);
      window.removeEventListener("resize", wait);
    };
  }, []);

  return id;
}

function ResearchCard({ area, paused, only }: {
  area: ResearchArea;
  paused: boolean;
  /** Whether this is the one drawing allowed to move. */
  only: boolean;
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
      <div ref={frame} data-drawing={area.id} data-running={(onScreen && only && !paused) || undefined}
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

/** The connection that Telepathy and Dhurta Sync are built on: in use, unlike the areas around it. */
function PeerCard() {
  const [open, setOpen] = useState(false);
  return (
    <article aria-labelledby="research-p2p" className="flex min-w-0 flex-col gap-5 rounded-2xl border border-outline-variant bg-surface-mid p-3 sm:p-4 lg:col-span-6">
      <div className="rw-art flex flex-1 flex-col justify-center">
        <PeerArt />
      </div>
      <div className="flex min-w-0 flex-col items-start gap-3 px-2 pb-2 sm:px-3">
        <span className="font-mono text-mono-sm text-on-surface-variant">P2P connection</span>
        <h3 id="research-p2p" className="text-balance font-headline text-title-lg text-on-surface sm:text-headline-md">Peer-to-peer connection</h3>
        <p className="text-pretty text-body-md text-on-surface-variant">
          Devices connect to each other directly whenever the network allows. This is the foundation of Telepathy and Dhurta Sync.
        </p>
        <button type="button" aria-expanded={open} aria-controls="p2p-detail" onClick={() => setOpen(!open)}
          className="inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-lg border border-outline-variant px-3 text-label-sm font-semibold text-on-surface hover:border-secondary active:border-secondary">
          <Plus size={14} strokeWidth={1.5} aria-hidden="true" className={`transition-transform duration-150 motion-reduce:transition-none ${open ? "rotate-45" : ""}`} />
          {open ? "Hide details" : "Inspect details"}
        </button>
        <div id="p2p-detail" hidden={!open} className="rounded-lg border border-outline-variant bg-surface-lowest p-4 font-mono text-mono-sm text-on-surface">
          Used in: Telepathy, Dhurta Sync · Transport: WebRTC · Accounts: not required
        </div>
      </div>
    </article>
  );
}

export default function Research() {
  const [paused, setPaused] = useState(false);
  const nearest = useNearestDrawing();
  return (
    <section id="research" className="scroll-mt-16 border-y border-outline-variant bg-surface-low">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading title="Research and technology">
            Six areas we focus on, and the peer-to-peer connection some of our products use. The areas are directions we are exploring, not finished results.
          </SectionHeading>
          <button type="button" onClick={() => setPaused((p) => !p)}
            className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border border-outline-variant px-3 text-label-sm font-semibold text-on-surface hover:border-secondary motion-reduce:hidden">
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            {paused ? "Play illustrations" : "Pause illustrations"}
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {researchAreas.map((area) => (
            <Fragment key={area.id}>
              <ResearchCard area={area} paused={paused} only={area.id === nearest} />
              {area.id === "privacy" && <PeerCard />}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
