/** How much the icon in the middle of the belt grows, and over what distance it falls off. */
const GROWTH = 0.45;
const REACH = 1.2;

interface Belt {
  index: number;
  count: number;
  /** Distance between icon centres, in px. */
  step: number;
  /** Width of the banner, in px. */
  width: number;
  /** Distance the belt has moved, in px. */
  travel: number;
}

/** Centre of one icon and its size. An icon leaving on the right comes back in from the left. */
export function beltPlace({ index, count, step, width, travel }: Belt): { x: number; scale: number } {
  const lap = count * step;
  const x = ((((index * step + travel) % lap) + lap) % lap) - step;
  const away = (x - width / 2) / (step * REACH);
  return { x, scale: 1 + GROWTH * Math.exp(-away * away) };
}
