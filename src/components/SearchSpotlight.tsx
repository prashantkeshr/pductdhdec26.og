import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { SCREENS } from "@/lib/screens";
import AppIcon from "./AppIcon";
import DeviceFrames from "./DeviceFrames";
import { Window } from "./WindowFrame";

const search = products.find((p) => p.slug === "search")!;
const screens = SCREENS.filter((s) => s.slug === "search");

export default function SearchSpotlight() {
  return (
    <div id="dhurta-search" className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-8 lg:py-24">
      <div>
        <Window title={search.name}>
          <div className="grid grid-cols-1 gap-8 p-4 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="flex min-w-0 flex-col items-start gap-6 lg:col-span-5">
              <AppIcon product={search} size={64} />
              <div className="flex flex-col gap-3">
                <p className="text-balance font-headline text-headline-m font-semibold text-on-surface md:text-headline">{search.tagline}</p>
                <p className="text-pretty text-body-lg text-on-surface-variant">{search.description}</p>
              </div>
              <dl className="flex w-full flex-col border-t border-outline-variant">
                {search.featureGroups!.map((g) => (
                  <div key={g.title} className="grid grid-cols-1 gap-1 border-b border-outline-variant py-3 sm:grid-cols-[6rem_1fr] sm:gap-4">
                    <dt className="font-mono text-mono-md text-tertiary">{g.title}</dt>
                    <dd>
                      <ul className="flex flex-col gap-1 text-body-md text-on-surface">
                        {g.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
              <Link href={`/products/${search.slug}/`}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-label-lg font-semibold text-on-primary hover:bg-primary-hover active:bg-primary-hover">
                Explore {search.name} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="min-w-0 lg:col-span-7">
              <DeviceFrames screens={screens} current={0} lazy />
            </div>
          </div>
        </Window>
      </div>
    </div>
  );
}
