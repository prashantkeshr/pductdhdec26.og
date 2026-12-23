"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { LayoutGrid } from "lucide-react";
import { MAGNIFY, itemCenter, magnify, nextInView, pointerInRow, showAll } from "@/lib/dock";
import { useReducedMotion } from "@/lib/reducedMotion";
import { hubProducts } from "@/lib/select";
import AppIcon from "./AppIcon";

const products = hubProducts();
/** "All" comes first, so it is on screen even where the dock has to scroll. */
const centers = [null, ...products].map((_, i) => itemCenter(i));
const SPRING = { mass: 0.1, stiffness: 180, damping: 14 };

/** The products whose card is in the middle of the screen. */
function useCardsInView() {
  const [inView, setInView] = useState<ReadonlySet<string>>(new Set());

  useEffect(() => {
    const section = document.getElementById("products");
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => setInView((current) => nextInView(current, entries.map((e) => ({
        slug: (e.target as HTMLElement).dataset.product!,
        isIntersecting: e.isIntersecting,
      })))),
      // A thin band around the middle, so only the row being read is marked.
      { rootMargin: "-45% 0px -45% 0px" },
    );
    let watched: Element[] = [];
    const watch = () => {
      const cards = Array.from(section.querySelectorAll("[data-product]"));
      if (cards.length === watched.length && cards.every((c, i) => c === watched[i])) return;
      watched = cards;
      observer.disconnect();
      setInView(new Set());
      cards.forEach((c) => observer.observe(c));
    };
    watch();
    // The category filter replaces the cards.
    const mutations = new MutationObserver(watch);
    mutations.observe(section, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return inView;
}

/** Whether the hero has moved up far enough that the dock cannot cover its caption. */
function useHeroPassed() {
  // False on the server and on first paint, so the two render alike.
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("ecosystem");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPassed(!entry.isIntersecting),
      // Only the lower half counts: the dock waits until the hero has left it.
      { rootMargin: "-50% 0px 0px 0px" },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return passed;
}

/** Jumps, without smooth scrolling: the drawer locks the page at once and would cut a scroll short. */
function showCard(slug: string) {
  const card = document.querySelector<HTMLElement>(`[data-product="${slug}"]`);
  // A filtered-out product has no card, so its grid is shown instead.
  const target = card ?? document.getElementById("products");
  if (!target) return;
  const fits = card && card.offsetHeight < window.innerHeight - 180;
  target.scrollIntoView({ behavior: "instant", block: fits ? "center" : "start" });
}

interface ItemProps {
  index: number;
  pointer: MotionValue<number | null>;
  label: string;
  current?: boolean;
  children: (className: string) => ReactNode;
}

function DockItem({ index, pointer, label, current, children }: ItemProps) {
  const scale = useSpring(useTransform(pointer, (x) => magnify(x, centers).items[index].scale), SPRING);
  const x = useSpring(useTransform(pointer, (p) => magnify(p, centers).items[index].shift), SPRING);

  return (
    <motion.li className="dock-item relative flex size-11 shrink-0" style={{ x }} data-current={current || undefined}>
      <motion.span className="flex size-11 origin-bottom" style={{ scale }}>
        {children("dock-link flex size-11 items-center justify-center rounded-xl")}
      </motion.span>
      <span aria-hidden="true" className="dock-tip">{label}</span>
    </motion.li>
  );
}

export default function FloatingDock({ onSelect }: { onSelect(slug: string): void }) {
  const reduced = useReducedMotion();
  const inView = useCardsInView();
  const shown = useHeroPassed();
  /** Pointer position along the row of items; null when nothing is magnified. */
  const pointer = useMotionValue<number | null>(null);
  const background = useSpring(useTransform(pointer, (x) => magnify(x, centers).grow), SPRING);
  const scroller = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const stretch = useTransform(background, (grow) => 1 + grow / (plate.current?.offsetWidth || Infinity));

  useEffect(() => { if (reduced) pointer.set(null); }, [reduced, pointer]);

  // On narrow screens the dock scrolls; bring the first marked product into it.
  const first = products.find((p) => inView.has(p.slug))?.slug;
  useEffect(() => {
    const box = scroller.current;
    const item = box?.querySelector<HTMLElement>("[data-current]");
    if (!box || !item) return;
    const left = item.offsetLeft - (box.clientWidth - item.offsetWidth) / 2;
    const hidden = item.offsetLeft < box.scrollLeft || item.offsetLeft + item.offsetWidth > box.scrollLeft + box.clientWidth;
    if (hidden) box.scrollTo({ left, behavior: reduced ? "instant" : "smooth" });
  }, [first, reduced]);

  const follow = (e: PointerEvent) => {
    if (reduced || !row.current) return;
    pointer.set(pointerInRow(e.clientX, row.current.getBoundingClientRect().left));
  };
  const rest = () => pointer.set(null);
  const focus = (index: number, target: HTMLElement) => {
    // Keyboard focus magnifies like the mouse; focus left behind by a click does not.
    if (!reduced && target.matches(":focus-visible")) pointer.set(centers[index]);
  };

  return (
    // Hidden is also inert: out of the tab order and out of reach while it fades.
    <nav aria-label="Product dock" inert={!shown} data-hidden={!shown || undefined}
      className="dock pointer-events-none fixed inset-x-0 z-30 flex justify-center px-3">
      <div className="relative min-w-0 max-w-full">
        <motion.div ref={plate} aria-hidden="true" className="dock-plate pointer-events-auto absolute bottom-0 h-[62px] rounded-[1.25rem]"
          style={{ scaleX: stretch }} />
        <div ref={scroller} className="dock-scroll relative overflow-x-auto overflow-y-hidden overscroll-x-contain">
          <ul ref={row} className="pointer-events-auto mx-auto flex w-max gap-2 pb-[11px] pt-[7px]"
            style={{ paddingInline: MAGNIFY.pad }}
            // A finger magnifies while it presses; a mouse for as long as it is over the dock.
            onPointerDown={follow}
            onPointerMove={follow}
            onPointerUp={(e) => { if (e.pointerType !== "mouse") rest(); }}
            onPointerCancel={rest}
            onPointerLeave={rest}
            onBlur={rest}
          >
            <DockItem index={0} pointer={pointer} label="All products">
              {(className) => (
                <a href="#products" aria-label="All products" className={`${className} dock-all`} onClick={() => showAll()} onFocus={(e) => focus(0, e.currentTarget)}>
                  <LayoutGrid size={20} strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
            </DockItem>
            {products.map((p, i) => (
              <DockItem key={p.slug} index={i + 1} pointer={pointer} label={p.name} current={inView.has(p.slug)}>
                {(className) => (
                  <Link
                    href={`/products/${p.slug}/`}
                    aria-label={p.name}
                    aria-current={inView.has(p.slug) ? "true" : undefined}
                    className={className}
                    onFocus={(e) => focus(i + 1, e.currentTarget)}
                    onNavigate={(e) => {
                      e.preventDefault();
                      showCard(p.slug);
                      onSelect(p.slug);
                    }}
                  >
                    <AppIcon product={p} size={44} />
                  </Link>
                )}
              </DockItem>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
