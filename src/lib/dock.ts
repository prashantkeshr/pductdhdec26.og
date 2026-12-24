/** Dock geometry in pixels. Items sit in one row, `gap` apart. */
export const MAGNIFY = { size: 44, gap: 8, pad: 10, max: 1.45, range: 120 } as const;

/** A screen x as a distance along the items: the row's box starts `pad` before the first one. */
export const pointerInRow = (clientX: number, rowLeft: number) => clientX - rowLeft - MAGNIFY.pad;

const SHOW_ALL = "dock:show-all";

/** The dock's "All" asks the grid to drop its category filter. */
export const showAll = (target: EventTarget = window) => {
  target.dispatchEvent(new Event(SHOW_ALL));
};

export function onShowAll(listener: () => void, target: EventTarget = window) {
  target.addEventListener(SHOW_ALL, listener);
  return () => target.removeEventListener(SHOW_ALL, listener);
}

/** Center of the item at `index`, measured from the left edge of the first. */
export const itemCenter = (index: number) => index * (MAGNIFY.size + MAGNIFY.gap) + MAGNIFY.size / 2;

/**
 * Sizes each item by its distance from the pointer and pushes the others aside to make room.
 * Both are transforms, so the row never reflows. `grow` is the width the row has gained.
 */
export function magnify(pointer: number | null, centers: number[]) {
  const scales = centers.map((center) => {
    const d = pointer === null ? Infinity : Math.abs(pointer - center);
    return d < MAGNIFY.range ? 1 + ((MAGNIFY.max - 1) * (1 + Math.cos((Math.PI * d) / MAGNIFY.range))) / 2 : 1;
  });
  const extras = scales.map((s) => (s - 1) * MAGNIFY.size);
  const grow = extras.reduce((sum, e) => sum + e, 0);
  let before = 0;
  const items = scales.map((scale, i) => {
    const shift = before + extras[i] / 2 - grow / 2;
    before += extras[i];
    return { scale, shift };
  });
  return { items, grow };
}

/** Which cards are in the reading band, after what the observer just reported. */
export function nextInView(
  current: ReadonlySet<string>,
  entries: { slug: string; isIntersecting: boolean }[],
): ReadonlySet<string> {
  const changed = entries.filter((e) => e.isIntersecting !== current.has(e.slug));
  if (!changed.length) return current;
  const next = new Set(current);
  for (const e of changed) {
    if (e.isIntersecting) next.add(e.slug);
    else next.delete(e.slug);
  }
  return next;
}

/**
 * Where a scrolling dock should move to: the start when nothing is marked, the marked item centred
 * when it is out of sight, and null to stay put.
 */
export function dockScroll(
  item: { offsetLeft: number; offsetWidth: number } | null,
  box: { scrollLeft: number; clientWidth: number },
): number | null {
  if (!item) return box.scrollLeft ? 0 : null;
  const hidden = item.offsetLeft < box.scrollLeft || item.offsetLeft + item.offsetWidth > box.scrollLeft + box.clientWidth;
  return hidden ? item.offsetLeft - (box.clientWidth - item.offsetWidth) / 2 : null;
}
