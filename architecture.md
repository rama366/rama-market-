# Crafted Men architecture and design

## Design movement

Crafted Men follows a contemporary editorial marketplace movement: quiet luxury meets practical local discovery. The layout favors asymmetrical storytelling, generous whitespace, tactile rounded surfaces, and a warm print-inspired palette instead of a generic dashboard grid.

## Core principles

1. Make the next useful action obvious without flattening the experience into a catalogue.
2. Pair broad discovery with grounded trust signals: registered profiles, seller location, photos, and direct enquiry.
3. Keep AI assistive and reviewable; suggestions never become marketplace facts or saved data without user action.
4. Treat mobile as a first-class browsing and selling surface with accessible feedback for every async action.

## Color philosophy and typography

Warm off-white backgrounds keep long discovery sessions calm. Deep botanical green carries trust and navigation. Clay/rust marks action and human warmth, while sage blocks provide soft grouping. Playfair Display is used for editorial headings and DM Sans for interface text, labels, and controls.

## Layout and signature elements

Public pages use broad asymmetric hero sections, offset editorial cards, and rounded image fields. Repeated signature elements are the botanical-green wordmark treatment, clay micro-labels, and soft sage utility panels for nearby discovery, seller tools, and AI guidance. Detail pages keep an obvious escape route, a prominent gallery, and a sticky-feeling offer panel at larger widths without hiding the enquiry path on mobile.

## Interaction and animation

Actions use short hover elevation and color transitions, never decorative motion that delays understanding. Native controls remain keyboard accessible with visible focus rings. Async mutations show an inline spinner and a nearby success/error sentence. Reduced-motion preferences should be respected by shared utilities and browser defaults.

## Brand essence and voice

Crafted Men is the considered marketplace for finding useful things and the people behind them. Personality: thoughtful, confident, human. Headlines sound editorial and direct ("Find what moves your world."); CTAs sound inviting and concrete ("Share your next offer.").

## Wordmark and signature color

The wordmark is a compact uppercase CRAFTED MEN lockup paired with a circular C mark. The ownable signature color is botanical green `#193d2b`, balanced by clay `#b85a3f` for action and emphasis.

## Technical architecture

- React 19, TypeScript, Vite, Tailwind 4, Wouter, Radix UI, and Lucide power the browser experience.
- Express and tRPC expose typed procedures. Zod validates all inputs, while protected procedures re-check authenticated account type and seller ownership.
- Drizzle ORM targets MySQL/TiDB. Marketplace queries and mutations remain in `server/db.ts`; router contracts remain in `server/routers.ts`.
- Manus OAuth owns login sessions. Project storage owns uploaded listing images. The built-in LLM is called only from the server.
- The route manifest is served from `client/public/manus-routes.json`. Preview runs the existing `pnpm dev` command on the managed port.
- AI auto-fill accepts only an authenticated seller's `/manus-storage/` image URL, resolves a signed server-side reference, requests structured suggestions, validates the returned shape, and sends suggestions to the form for seller review.

## Durable boundaries

Do not commit credentials or database URLs. Do not persist browser coordinates unless the product explicitly changes. Do not trust client-provided roles, seller IDs, listing ownership, membership state, or AI output. Crafted+ remains interest-only until a payment integration is deliberately configured.
