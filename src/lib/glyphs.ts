/**
 * Drawn icons for products without a logo of their own: 24×24 grid, 1.75 stroke, round caps and joins, no fills.
 * Art stays inside 3–21 so every glyph has the same optical size.
 */

const rect = (x: number, y: number, w: number, h: number, r = 2) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}` +
  `h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

export const GLYPHS: Record<string, string[]> = {
  // Textbook with a chip on the cover: computer systems.
  "books-cs": [
    "M5 18.5v-13A2.5 2.5 0 0 1 7.5 3H19v18H7.5a2.5 2.5 0 0 1 0-5H19",
    rect(9.5, 7, 5, 5, 1),
  ],
};
