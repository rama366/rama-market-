# Crafted Men product requirements

## Product purpose

Crafted Men is a full-stack marketplace that helps registered buyers discover products and services from registered sellers. The marketplace introduces buyers and sellers; it does not claim to process a sale unless a payment integration is explicitly configured.

## Buyer journey

- Browse a public directory across fashion, uniforms, workwear, safety gear, work footwear, workplace textiles, and garment-care services.
- Browse fashion listings by garment type, including tops, shirts, trousers, shorts, shoes, caps, jewellery, underwear, jackets, and dresses.
- Search by title, description, location, or category and optionally discover nearby sellers using the visitor's approximate browser location and a bounded distance filter.
- Open a stable listing detail page with photos, seller identity, location, price, enquiry form, wishlist control, and social sharing.
- Sign in, create a buyer profile, save listings, organize saved items by recency or price, and filter saved items by a maximum price.
- Receive in-app notifications when saved listings drop in price or change availability.
- Ask Crafted Men Guide for grounded marketplace help using typed questions or suggested prompt chips.

## Seller journey

- Sign in and create a seller profile with public name, optional business details, bio, city, phone, and geocoded marketplace coordinates.
- Create, edit, publish, pause, and archive listings with title, description, category, optional price, location, and up to six project-storage-backed images.
- Use an explicit AI draft action on an uploaded cover image to suggest listing fields. AI suggestions must remain editable and must never save or publish without seller review.
- Register interest in Crafted+ without collecting payment details in the current build.

## AI and privacy boundaries

Crafted Men Guide gives concise, non-authoritative marketplace assistance and must not invent availability, prices, seller contact details, identities, payment capability, or policies. Image analysis is server-side, seller-authenticated, limited to project-storage images, and returns suggestions only. Browser location is used for nearby queries and is not persisted by the marketplace UI.

## Visual and interaction direction

Maintain the existing polished editorial style: warm off-white surfaces, botanical green, clay/rust accents, sage blocks, serif display headings, restrained rounded cards, visible focus states, and mobile-first layouts. Every interactive state needs loading, empty, success, and actionable error feedback where relevant.

## Acceptance checks

- Existing authentication, seller ownership, storage-prefix validation, wishlist, notification, nearby discovery, and enquiry behavior remains intact.
- Sharing uses native share when available, otherwise a clipboard fallback, and visibly reports success, cancellation, or failure.
- Prompt chips call the same protected send path as typed assistant messages.
- Wishlist sort/filter controls work without mutating server data and explain when a filter hides all saved items.
- AI image analysis validates the seller and image path, parses a structured response, and surfaces a review-before-save message.
- The preview, route manifest, TypeScript diagnostics, deterministic tests, production build, and reusable skill validation pass before the final checkpoint.
