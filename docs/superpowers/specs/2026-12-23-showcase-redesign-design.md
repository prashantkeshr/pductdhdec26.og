# products.dhurta.org redesign

Date: 23 December 2026. Status: waiting for approval.

## Intent
Present Dhurta's products as one serious, premium family, so a visitor can understand what exists and open a product quickly.

## Goals
- A precise, "operating system" feel (in the spirit of Linear, Raycast and Apple) in dark and light.
- Every product reachable from the hub, dock, grid or `Cmd+K`.
- Adding a product means adding one data entry.

## Not in this version
- Connector lines, data packets, workflow strip and integrations tab. No apps pass data to each other today.
- Prices.

## Would count as failure
- Cartoonish icons or decoration.
- A claim that has not been confirmed (encryption standard, telemetry, platform, integration).
- Motion that hides content, stutters or ignores reduced motion.

## Constraints
- Stays a static Next.js export on GitHub Pages, with TypeScript and Tailwind 4.
- Product pages at `/products/<slug>/` keep their addresses.
- The product list is the real one (16 entries, including the book), not the placeholder roster in the brief.

## Approaches
| Approach | Gains | Costs |
|---|---|---|
| Restyle the current pages | Quickest, least risk | No hub, dock, drawers or search |
| **Rebuild the interface in the same project (chosen)** | Full brief; keeps data, demos, addresses and deploy | Most of the interface is rewritten |
| New Vite project | Clean slate | Loses static product pages; redoes deployment |

## Look
- Dark: canvas `#090D16`, cards `#111827`, hairlines `rgba(255,255,255,.08)`.
- Light: canvas `#F8FAFC`, cards `#FFFFFF`, hairlines `rgba(15,23,42,.08)`.
- Accents: mint `#00F5D4`, violet `#7B2CBF`, cobalt `#2563EB`. Text and controls use darker or lighter shades where needed for WCAG AA contrast.
- Type: Plus Jakarta Sans for text and headings, JetBrains Mono for labels, self-hosted through `next/font`.
- Icons: one new set of monoline geometric SVGs in squircle containers, with separate layers for container, glow and strokes. `lucide-react` for interface controls.
- Illustration: fine-line geometric diagrams and orbit rings drawn in SVG. No characters or mascots.
- Theme toggle follows the system setting at first, remembers the choice, and also switches the built-in demos. Embedded live sites keep their own theme.

## Page, top to bottom
1. **Header:** Dhurta emblem, section links, theme toggle, search.
2. **Hero:** headline, short line, "Explore all apps" and "Contact us". Central Dhurta hub with eight products around it: Senses, Suite, Telepathy, Voltara, Veda, Kernal, Personality, Browser. Idle float; tilt, glow and stroke animation on hover; name, role and status in a tooltip.
3. **Bento grid:** filters built from the existing categories; all products; status badge, three capability tags, small preview on larger cards, "Full details".
4. **Comparison:** "One app" against "The whole family", only for things that are true today (what you get, where it runs, cost of switching between them). If there are fewer than four true rows, the section is left out.
5. **Books, research, roadmap, contact:** current content in the new style.
6. **Dock:** the eight hub products plus "All". Magnifies on hover, marks the section in view, scrolls sideways on phones, respects safe areas.

## Details drawer and product pages
The drawer opens with the icon moving into its header. It has: identity and "Open app" (only when there is an address); demo; up to four capability cards; tabs for workflows, architecture and platforms. A tab or field with no confirmed content is not shown. No "Documentation" button until documentation exists. The product page shows the same content at full width, plus the live site where one exists.

## Demos
Reuse the existing demos in `ProductMockup.tsx`, restyled with theme tokens. Products without one get a designed line illustration, not a fake app screen.

## Behaviour
- `Cmd/Ctrl+K` searches name, tagline, features and tags; Enter opens details.
- Every hover effect has a tap or scroll equivalent.
- Keyboard: visible focus, Escape closes drawer and search, focus returns to where it was.
- `prefers-reduced-motion` turns off floating, tilt, morphing and stroke drawing.

## Build notes
- `src/lib/products.ts` stays the single data source (typed, so no separate `apps.json`), extended with icon layers, accent, platforms and optional tabs.
- shadcn/ui for drawer, tabs, tooltip and command dialog.
- Framer Motion only; GSAP is removed if nothing else needs it.
- Components: `HeroEcosystem`, `FloatingDock`, `BentoShowcase`, `AppDetailDrawer`, `CommandMenu`, `AppIcon`, `ThemeToggle`.
- Also add favicon, social preview image, sitemap, `robots.txt` and a 404 page, and fix Veda's address to `https://veda.dhurta.org/`.

## Checks before publishing
Build passes; every product page and link answers; dark and light at phone and desktop widths; keyboard walk-through; reduced motion; no console errors. Nothing is pushed without your approval.

## My calls, for you to check
1. Fonts, the eight hub products and the dock limit.
2. Dhurta Browser stays "Coming soon" although its address answers.
3. Platforms show "Web" only where there is a working address, until you confirm others.
4. The current red Fraunces design is fully replaced.
