# Showcase Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the products.dhurta.org interface as a premium dark/light showcase with a hub, dock, bento grid, detail drawer and command search.

**Architecture:** Same static Next.js export. Pure selection logic lives in `src/lib/` under unit tests; one component per section reads `products.ts`. A single detail body is shared by the drawer and the product pages.

**Tech Stack:** Next 16.2.10, React 19, TypeScript, Tailwind 4, framer-motion, shadcn/ui (Radix, cmdk), lucide-react, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-23-showcase-redesign-design.md`

## Global Constraints
- Static export to GitHub Pages; `/products/<slug>/` addresses unchanged.
- No unconfirmed claims (encryption, telemetry, platform, integration). Empty field or tab is not rendered. No "Documentation" button.
- No connector lines, data packets, workflow strip, integrations tab or prices.
- No cartoonish icons, emoji or mascots.
- Dark: `#090D16` canvas, `#111827` cards, `rgba(255,255,255,.08)` hairlines. Light: `#F8FAFC`, `#FFFFFF`, `rgba(15,23,42,.08)`. Accents `#00F5D4`, `#7B2CBF`, `#2563EB`; text and controls meet WCAG AA.
- Plus Jakarta Sans and JetBrains Mono via `next/font`.
- Animate `transform`, `opacity` and SVG stroke only; all of it off under `prefers-reduced-motion`; every hover effect has a tap or scroll equivalent.
- Read the relevant guide in `node_modules/next/dist/docs/` before using a Next API.
- Work on branch `redesign`; commit after each task; never push.

**Left out under the spec's own rule:** the comparison table. Fewer than four rows can be filled with facts that are true today.

## Review Focus
1. Browser storage blocked: the theme toggle still works, without errors (Task 2).
2. Search with no match, only spaces or odd capitals: clear empty state, no crash (Task 1).
3. Product with no address: no "Open" button, no "Web" badge, no dead link (Task 1).
4. 320px-wide screen with the longest product name: no sideways scroll, dock does not cover the footer (Tasks 6, 8).
5. `Cmd+K` while a drawer is open: one overlay at a time, Escape returns focus correctly (Task 7).

---

### Task 1: Branch, test runner, product logic
**Files:** Modify `package.json`, `src/lib/products.ts`. Create `src/lib/select.ts`, `src/lib/select.test.ts`.

**Produces:**
- `HUB_SLUGS = ["senses","suite","telepathy","voltara","veda","kernal","personality","browser"] as const`
- `hubProducts(): Product[]`
- `searchProducts(query: string): Product[]` (name, tagline, features, tags; case-insensitive; blank returns all)
- `getPlatforms(p: Product): Platform[]`, where `Platform = "Web"|"Windows"|"macOS"|"Linux"|"iOS"|"Android"`
- `Product` gains optional `platforms?: Platform[]`, `workflows?: string[]`, `architecture?: string[]`

- [ ] `git switch -c redesign`; commit the five links and `docs/`.
- [ ] `npm i -D vitest`; add script `"test": "vitest run"`.
- [ ] Write tests:
```ts
expect(hubProducts().map(p => p.slug)).toEqual([...HUB_SLUGS]);
expect(searchProducts("  ")).toHaveLength(products.length);
expect(searchProducts("WEBRTC").length).toBe(0); // tech is not searched
expect(searchProducts("P2P").map(p => p.slug)).toContain("sync");
expect(searchProducts("zzzz")).toEqual([]);
expect(getPlatforms(bySlug("movi"))).toEqual([]);
expect(getPlatforms(bySlug("suite"))).toEqual(["Web"]);
expect(bySlug("veda").url).toBe("https://veda.dhurta.org/");
```
- [ ] `npm test` fails; implement; `npm test` passes; commit.

### Task 2: Theme, fonts, tokens
**Files:** Modify `src/app/globals.css`, `src/app/layout.tsx`. Create `src/lib/theme.ts`, `src/lib/theme.test.ts`, `src/components/ThemeToggle.tsx`.

**Produces:** `type Theme = "dark"|"light"`; `resolveTheme(stored: string|null, prefersLight: boolean): Theme`; `<ThemeToggle />`; `data-theme` on `<html>`.

- [ ] Tests: `resolveTheme(null,true)==="light"`, `resolveTheme(null,false)==="dark"`, `resolveTheme("dark",true)==="dark"`, `resolveTheme("junk",true)==="light"`. Fail, implement, pass.
- [ ] Keep existing token names so current classes keep working. Dark: primary `#2563EB`, secondary `#B583E8`, tertiary `#00F5D4`. Light override under `[data-theme="light"]`: secondary `#7B2CBF`, tertiary `#00796B`.
- [ ] Set the theme before first paint with an inline script; wrap storage access in `try`.
- [ ] Replace Google Fonts links with `next/font`.
- [ ] `npm run build` passes; check both themes in the browser, and with storage blocked; commit.

### Task 3: Icon set
**Files:** Create `src/lib/glyphs.ts`, `src/components/AppIcon.tsx`, `src/lib/glyphs.test.ts`. Delete the `public/products/*-icon.svg` and logo files once unused.

**Produces:** `GLYPHS: Record<string, string[]>` (SVG path data on a 24×24 grid, 1.75 stroke); `<AppIcon product size animate? layoutId? />` with separate container, glow and stroke layers.

- [ ] Test: every `products[i].slug` has a non-empty `GLYPHS` entry. Fail.
- [ ] Draw 16 glyphs, each matching what the product does (e.g. telepathy: ripples; sync: twin orbit; suite: tiled grid; veda: open book; browser: framed globe).
- [ ] Pass; review all 16 side by side at 32px and 64px in both themes; commit.

### Task 4: Header and hero
**Files:** Modify `SiteChrome.tsx`, `page.tsx`. Create `HeroEcosystem.tsx` (all new components in `src/components/`).

**Consumes:** `hubProducts`, `AppIcon`, `ThemeToggle`.
**Produces:** `HeroEcosystem({ onSelect }: { onSelect(slug: string): void })`; `SiteNav({ onHome, onSearch })`.

- [ ] Links: Ecosystem, Products, Research, Books, Roadmap, Contact. Headline kept: "Every Dhurta product, live in one place." Buttons: "Explore all apps", "Contact us".
- [ ] Hub with eight products on orbit rings; idle float ±5px staggered; tilt, glow, stroke draw and tooltip (name, short role, status).
- [ ] On touch, first tap shows the tooltip, second opens. Remove the featured rail.
- [ ] Check at 320, 768 and 1280px, keyboard and reduced motion; commit.

### Task 5: Demos in both themes
**Files:** Split `ProductMockup.tsx` into `src/components/demos/<Name>Demo.tsx` and `demos/index.tsx`; modify `globals.css`.

**Produces:** `getDemo(product: Product): React.ReactNode`; `<LineIllustration product />` for products without a demo.

- [ ] Replace fixed colours with theme tokens; remove emoji; add a "Preview · sample data" label; remove security wording that is not confirmed.
- [ ] `grep -nE "#[0-9a-fA-F]{6}" src/components/demos` shows only product accents; click through every demo in both themes; commit.

### Task 6: Bento grid and restyled sections
**Files:** Create `BentoShowcase.tsx`, `Research.tsx`, `Books.tsx`, `Roadmap.tsx`, `Contact.tsx`; slim `page.tsx`.

**Consumes:** `AppIcon`, `getDemo`, `products`, `CATEGORY_LABELS`.
**Produces:** `BentoShowcase({ onSelect })`; each card has `data-product="<slug>"` for the dock.

- [ ] Filters from existing categories; status badge, three features, preview on large cards, "Full details" (a link to the product page that opens the drawer on click).
- [ ] Keep current section copy. Check 320px: no sideways scroll; commit.

### Task 7: Drawer and command search
**Files:** `npx shadcn@latest add dialog sheet tabs tooltip command`. Create `ProductDetail.tsx`, `AppDetailDrawer.tsx`, `CommandMenu.tsx`, `Showcase.tsx` (holds which overlay is open); modify `ProductDetailClient.tsx`.

**Consumes:** `searchProducts`, `getPlatforms`, `getDemo`, `AppIcon`.
**Produces:** `ProductDetail({ product, variant: "drawer"|"page" })`; `type Overlay = null | {kind:"search"} | {kind:"detail", slug:string}`.

- [ ] Detail: identity, "Open app" if `url`, platforms, demo, up to four features, tabs only for fields with content. Page variant adds the live-site frame.
- [ ] Shared `layoutId={"icon-"+slug}` between card and drawer.
- [ ] `Cmd/Ctrl+K` replaces any open overlay; empty state "No product matches".
- [ ] Browser check: keyboard only, Escape, focus return, `Cmd+K` over an open drawer; commit.

### Task 8: Floating dock
**Files:** Create `FloatingDock.tsx`; modify `Showcase.tsx`, `globals.css`.

**Consumes:** `hubProducts`, `AppIcon`, `Overlay`.

- [ ] Eight products plus "All"; spring magnification; active dot via `IntersectionObserver` on `data-product`; click scrolls to the card and opens details.
- [ ] Horizontal scroll on phones, `env(safe-area-inset-bottom)`, page bottom padding so the footer stays clear; commit.

### Task 9: Site files and final checks
**Files:** Create `src/app/icon.svg`, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `not-found.tsx`. Remove `gsap` from `package.json`.

- [ ] `npm test && npm run build`; `out/` holds `404.html`, `sitemap.xml`, `robots.txt` and 16 product pages.
- [ ] Sitemap lists the home page and 16 product pages.
- [ ] Every page and outbound link answers; no console errors; dark and light at 375 and 1280px; keyboard and reduced-motion pass.
- [ ] Commit; show screenshots and ask before merging or pushing.
