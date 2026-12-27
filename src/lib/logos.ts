/** Each app's own main logo, copied from its project. A product not listed here draws its glyph. */
export const LOGOS: Record<string, string> = Object.fromEntries(
  Object.entries({
    senses: "png",
    suite: "webp",
    telepathy: "svg",
    voltara: "svg",
    kernal: "webp",
    veda: "webp",
    sync: "svg",
    "career-studio": "svg",
    movi: "svg",
    personality: "webp",
    namebloom: "svg",
    sportiya: "png",
    techpedia: "png",
    prayogika: "svg",
    browser: "webp",
    search: "png",
    motorx: "svg",
    panchang: "svg",
    eport: "svg",
    black: "png",
    sketch: "png",
    host: "png",
  }).map(([slug, ext]) => [slug, `/products/${slug}.${ext}`]),
);

export const BOOK_COVERS: Record<string, string> = { "books-cs": "/books-cs-cover.webp" };

export const ORG_LOGO = "/dhurta-logo.png";
