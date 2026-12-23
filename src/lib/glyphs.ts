/**
 * One icon family: 24×24 grid, 1.75 stroke, round caps and joins, no fills.
 * Art stays inside 3–21 so every glyph has the same optical size.
 */

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

const rect = (x: number, y: number, w: number, h: number, r = 2) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}` +
  `h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

export const GLYPHS: Record<string, string[]> = {
  // Lens: surfaces what is relevant.
  senses: ["M3 12c2.4-4.3 5.4-6.5 9-6.5s6.6 2.2 9 6.5c-2.4 4.3-5.4 6.5-9 6.5S5.4 16.3 3 12Z", circle(12, 12, 3)],
  // Tiled grid of tools.
  suite: [rect(4, 4, 7, 9), rect(13, 4, 7, 5), rect(13, 11, 7, 9), rect(4, 15, 7, 5)],
  // Ripples travelling both ways from one peer.
  telepathy: [
    circle(12, 12, 1.5),
    "M15.5 8.5a5 5 0 0 1 0 7",
    "M8.5 15.5a5 5 0 0 1 0-7",
    "M18.4 5.6a9 9 0 0 1 0 12.8",
    "M5.6 18.4a9 9 0 0 1 0-12.8",
  ],
  // Play inside a hexagon: play instantly.
  voltara: ["M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9Z", "M10 8.75 15.5 12 10 15.25Z"],
  // Code brackets around a core.
  kernal: ["M8 6.5 3 12l5 5.5", "M16 6.5l5 5.5-5 5.5", circle(12, 12, 2)],
  // Open book.
  veda: ["M12 7c-2-1.7-5-2.4-9-2v13.5c4-.4 7 .3 9 2 2-1.7 5-2.4 9-2V5c-4-.4-7 .3-9 2Z", "M12 7v13.5"],
  // Twin orbit: two bodies exchanging on one path.
  sync: [
    "M20 7.9A9 9 0 0 1 7.9 20",
    "M4 16.1A9 9 0 0 1 16.1 4",
    circle(18.4, 5.6, 2),
    circle(5.6, 18.4, 2),
    circle(12, 12, 3),
  ],
  // Résumé page.
  "career-studio": ["M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z", "M14 3v5h5", "M8.5 13h7", "M8.5 17h4"],
  // Film frame.
  movi: [rect(3, 5, 18, 14), "M7.5 5v14", "M16.5 5v14", "M3 12h4.5", "M16.5 12H21"],
  // Radar chart of personality dimensions.
  personality: ["M12 3.5l9 6.5-3.4 10.5H6.4L3 10Z", "M12 8l5 3.3-2.8 4.7-4.7.8-1.1-5.1Z"],
  // Four-petal geometric bloom.
  namebloom: [
    "M12 12C8.5 9.5 8.5 5 12 3c3.5 2 3.5 6.5 0 9Z",
    "M12 12c2.5-3.5 7-3.5 9 0-2 3.5-6.5 3.5-9 0Z",
    "M12 12c3.5 2.5 3.5 7 0 9-3.5-2-3.5-6.5 0-9Z",
    "M12 12c-2.5 3.5-7 3.5-9 0 2-3.5 6.5-3.5 9 0Z",
  ],
  // Performance trace.
  sportiya: ["M3 12.5h4L10 5l4 14 3-6.5h4"],
  // Cross-linked concepts.
  techpedia: [
    circle(12, 12, 2.5),
    circle(12, 5, 2),
    circle(5, 18, 2),
    circle(19, 18, 2),
    "M12 7v2.5",
    "M10 13.5l-3.3 3.2",
    "M14 13.5l3.3 3.2",
  ],
  // Lab flask.
  prayogika: ["M9.5 3v6l-5 8.8A2.1 2.1 0 0 0 6.3 21h11.4a2.1 2.1 0 0 0 1.8-3.2l-5-8.8V3", "M8 3h8", "M7 15h10"],
  // Framed globe.
  browser: [
    rect(3, 3, 18, 18, 5),
    circle(12, 12, 5.5),
    "M6.5 12h11",
    "M12 6.5a2.5 5.5 0 1 0 0 11 2.5 5.5 0 1 0 0-11Z",
  ],
  // Textbook with a chip on the cover: computer systems.
  "books-cs": [
    "M5 18.5v-13A2.5 2.5 0 0 1 7.5 3H19v18H7.5a2.5 2.5 0 0 1 0-5H19",
    rect(9.5, 7, 5, 5, 1),
  ],
};
