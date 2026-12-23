import type { Product } from "./products";

/** Products that get the wide card with a preview. Each has its own demo. */
export const LARGE_SLUGS = ["suite", "telepathy", "voltara", "kernal"];

export interface BentoTile {
  product: Product;
  large: boolean;
  /** Columns out of 12 on wide screens. */
  lg: 4 | 5 | 7 | 12;
  /** Columns out of 2 on tablets. */
  sm: 1 | 2;
}

/** Splits into rows of `size`; a lone leftover borrows from the row before it, when there is one to give. */
function rows<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  const last = out.at(-1);
  if (size > 2 && out.length > 1 && last?.length === 1) last.unshift(out[out.length - 2].pop()!);
  return out;
}

/** Two cards share a row unevenly, and the wide side swaps from one such row to the next. */
const pair = (i: number): BentoTile["lg"][] => (i % 2 ? [5, 7] : [7, 5]);

/**
 * Orders and sizes any set of products so that every row is full:
 * a row of large cards, then a row of compact ones, and so on.
 */
export function bentoTiles(list: Product[]): BentoTile[] {
  const large = rows(list.filter((p) => LARGE_SLUGS.includes(p.slug)), 2);
  const compact = rows(list.filter((p) => !LARGE_SLUGS.includes(p.slug)), 3);
  let pairs = 0;

  const sized = (row: Product[], isLarge: boolean): BentoTile[] => {
    const spans: BentoTile["lg"][] = row.length === 3 ? [4, 4, 4] : row.length === 2 ? pair(pairs++) : [12];
    return row.map((product, i) => ({
      product,
      large: isLarge,
      lg: spans[i],
      // On two columns a large card, or the odd one out, takes the whole row.
      sm: isLarge || (row.length % 2 === 1 && i === row.length - 1) ? 2 : 1,
    }));
  };

  return Array.from({ length: Math.max(large.length, compact.length) }, (_, i) => [
    ...sized(large[i] ?? [], true),
    ...sized(compact[i] ?? [], false),
  ]).flat();
}

/**
 * Shared by a card's icon and the drawer it opens. `grid` changes whenever the cards are
 * replaced, so a new card never flies in from where the old one was.
 */
export const cardIconId = (slug: string, grid: number) => `icon-${grid}-${slug}`;
