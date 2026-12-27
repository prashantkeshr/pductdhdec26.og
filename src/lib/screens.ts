/** Screenshots of the live public sites, taken 2026-12-24 (Sketch and Host 2026-12-27). Desktop is 1280x800, mobile 390x844. */
const SHOTS: [slug: string, name: string][] = [
  ["eport", "eport"],
  ["suite", "Dhurta Suite"],
  ["voltara", "Voltara"],
  ["motorx", "Motorx"],
  ["veda", "Veda"],
  ["search", "Dhurta Search"],
  ["sketch", "Dhurta Sketch"],
  ["host", "Dhurta Host"],
];

export const SCREENS = SHOTS.map(([slug, name]) => ({
  slug,
  name,
  desktop: `/screens/${slug}-desktop.webp`,
  mobile: `/screens/${slug}-mobile.webp`,
}));

/** Resolves once `ready` has settled, or after `ms`: a picture that never decodes holds nothing up. */
export function settleWithin(ready: Promise<unknown>, ms: number): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    const done = () => { clearTimeout(timer); resolve(); };
    ready.then(done, done);
  });
}
