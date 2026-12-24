"use client";

import { useId, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { detailTabs, type DetailTab } from "@/lib/detail";
import { SCREENS } from "@/lib/screens";
import { CATEGORY_LABELS, STATUS_DOT, STATUS_LABEL, type Product } from "@/lib/products";
import { getPlatforms } from "@/lib/select";
import AppIcon from "./AppIcon";
import DeviceFrames from "./DeviceFrames";
import { getDemo, hasDemo } from "./demos";
import SketchArt from "./SketchArt";
import { Window } from "./WindowFrame";

const CHIP = "inline-flex items-center gap-1.5 rounded-full border border-outline-variant px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant";
const HEADING = "font-mono text-mono-sm uppercase text-on-surface-variant";

function Tabs({ tabs }: { tabs: DetailTab[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const current = tabs[active] ?? tabs[0];

  // Arrow keys move between tabs, as in the ARIA tabs pattern.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    e.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-3">
      <div role="tablist" aria-label="More about this product" onKeyDown={onKeyDown} className="flex gap-1 border-b border-outline-variant">
        {tabs.map((t, i) => (
          <button key={t.id} type="button" role="tab" id={`${id}-${t.id}`} aria-controls={`${id}-panel`}
            aria-selected={t === current} tabIndex={t === current ? 0 : -1} onClick={() => setActive(i)}
            className={`cursor-pointer border-b-2 px-3 py-2 text-label-lg font-semibold ${t === current ? "border-primary text-on-surface" : "border-transparent text-on-surface-variant"}`}>
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${current.id}`} tabIndex={0}>
        <ul className="flex flex-col gap-2 text-body-md text-on-surface">
          {current.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </div>
  );
}

/** A product still being built says so once, in its status chip: no tagline, description or preview. */
const unbuilt = (product: Product) => product.status === "coming-soon";

function Badges({ product }: { product: Product }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={CHIP}>{CATEGORY_LABELS[product.category]}</span>
      <span className={CHIP}>
        <span aria-hidden="true" className={`size-1.5 rounded-full ${STATUS_DOT[product.status]}`} />
        {unbuilt(product) ? "In development" : STATUS_LABEL[product.status]}
      </span>
    </div>
  );
}

function OpenApp({ product }: { product: Product }) {
  if (!product.url) return null;
  return (
    <a href={product.url} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center gap-2 self-start whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-label-lg font-semibold text-on-primary transition-colors duration-150 hover:bg-primary-hover">
      {product.linkLabel ?? "Open app"} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function Platforms({ product }: { product: Product }) {
  const platforms = getPlatforms(product);
  if (!platforms.length) return null;
  return (
    <div className="flex flex-col gap-2">
      <h3 className={HEADING}>Platforms</h3>
      <ul className="flex flex-wrap gap-1.5">
        {platforms.map((p) => <li key={p} className={CHIP}>{p}</li>)}
      </ul>
    </div>
  );
}

function Features({ product }: { product: Product }) {
  if (!product.features.length) return null;
  return (
    <div className="flex flex-col gap-2">
      <h3 className={HEADING}>Features</h3>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {product.features.slice(0, 4).map((f) => (
          <li key={f} className="flex items-start gap-2 rounded-xl border border-outline-variant bg-surface-high/60 p-3 text-body-md text-on-surface">
            <Check size={16} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-tertiary" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Demo({ product }: { product: Product }) {
  if (unbuilt(product)) {
    return <div className="sketch-art rounded-xl border border-outline-variant bg-surface-lowest p-4 sm:p-8"><SketchArt /></div>;
  }
  // Where there is no interactive demo, the real screens stand in for a drawing.
  const shots = SCREENS.filter((s) => s.slug === product.slug);
  if (shots.length && !hasDemo(product)) return <DeviceFrames screens={shots} current={0} lazy />;
  // The bare illustration is only a drawing, so it needs less height than a demo.
  return (
    <div className={`${hasDemo(product) ? "h-[23rem]" : "h-60"} shrink-0 overflow-hidden rounded-xl border border-outline-variant`}>
      {getDemo(product, { bare: true })}
    </div>
  );
}

/** A Dhurta window frame holding the product's features by group. */
function WorkspaceWindow({ product }: { product: Product }) {
  if (!product.featureGroups) return null;
  return (
    <Window title="Dhurta workspace">
      <div className="flex flex-col gap-4 p-4 sm:p-6">
        {product.featureGroups.map((group) => (
          <div key={group.title} className="flex flex-col gap-3 rounded-xl border border-outline-variant bg-surface-high/60 p-4">
            <h3 className="font-headline text-title-md text-on-surface">{group.title}</h3>
            <ul className="flex flex-col gap-2 text-body-md text-on-surface">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check size={16} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-tertiary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Window>
  );
}

type Props =
  | { product: Product; variant: "page" }
  | {
      product: Product;
      /** Must be rendered inside a Dialog.Content: it supplies the title, description and close button. */
      variant: "drawer";
      /** Set when the icon should travel here from the card it was opened from. */
      iconLayoutId?: string;
      /** Leaving for the product page. */
      onNavigate: () => void;
    };

/** One body for the drawer and the product page, so both say the same things. */
export default function ProductDetail(props: Props) {
  const { product } = props;
  const tabs = detailTabs(product);
  const extra = tabs.length > 0 && <Tabs key={product.slug} tabs={tabs} />;

  if (props.variant === "page") {
    return (
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-4 py-8 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex min-w-0 flex-col items-start gap-4 sm:flex-row sm:gap-6">
            <AppIcon product={product} size={64} animate />
            <div className="flex min-w-0 flex-col gap-2">
              <h1 className="break-words font-headline text-headline-m text-on-surface md:text-headline">{product.name}</h1>
              <Badges product={product} />
              {!unbuilt(product) && <p className="text-title-md text-on-surface">{product.tagline}</p>}
              {!unbuilt(product) && <p className="max-w-prose text-body-lg text-on-surface-variant">{product.description}</p>}
            </div>
          </div>
          <OpenApp product={product} />
        </div>
        {product.featureGroups ? (
          // Its screens with the feature window beside them.
          <>
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <DeviceFrames screens={SCREENS.filter((s) => s.slug === product.slug)} current={0} />
              </div>
              <div className="min-w-0 lg:col-span-5">
                <WorkspaceWindow product={product} />
              </div>
            </div>
            <Platforms product={product} />
            {extra}
          </>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-5">
              <Features product={product} />
              <Platforms product={product} />
              {extra}
            </div>
            <div className="min-w-0 lg:col-span-7">
              <Demo product={product} />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      {/* Outside the scroller, so the travelling icon always lands where it was measured. */}
      <header className="relative flex shrink-0 items-start gap-4 border-b border-outline-variant p-5 sm:px-6">
        <AppIcon product={product} size={56} layoutId={props.iconLayoutId} />
        <div className="drawer-rise flex min-w-0 flex-1 flex-col gap-1.5">
          <Dialog.Title className="break-words font-headline text-title-lg font-semibold text-on-surface">{product.name}</Dialog.Title>
          {unbuilt(product) ? (
            <Dialog.Description asChild><div><Badges product={product} /></div></Dialog.Description>
          ) : (
            <>
              <Dialog.Description className="text-body-md text-on-surface-variant">{product.tagline}</Dialog.Description>
              <Badges product={product} />
            </>
          )}
        </div>
        <Dialog.Close aria-label="Close details"
          className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-outline-variant text-on-surface hover:border-secondary">
          <X size={16} aria-hidden="true" />
        </Dialog.Close>
      </header>
      <div className="drawer-rise drawer-scroll relative flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain p-5 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <OpenApp product={product} />
          <Link href={`/products/${product.slug}/`} onClick={props.onNavigate}
            className="inline-flex items-center gap-1.5 py-2 text-label-lg font-semibold text-on-surface-variant hover:text-on-surface">
            Full page <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
        {!unbuilt(product) && <p className="text-body-lg text-on-surface-variant">{product.description}</p>}
        <Platforms product={product} />
        <Demo product={product} />
        <Features product={product} />
        {extra}
      </div>
    </>
  );
}
