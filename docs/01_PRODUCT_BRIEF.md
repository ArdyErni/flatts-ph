# 01 — Product brief and MVP requirements

## Context

FLATTS PH currently operates a Philippines-focused Shopee bookstore with hundreds of products. Shared screenshots show a mix of Philippine literature, literary classics, children's books, collections/bundles, contemporary fiction, self-help, history/memoir, and poetry. The owner wants a distinctive direct storefront and to reduce future reliance on marketplace transaction fees.

## Goal

Prototype an independent storefront where first-time readers can discover, evaluate and prepare to buy books with a seamless journey, establishing the design and interaction foundation for a later real checkout. The **MVP must not actually take orders or payments**.

## Positioning and tone

“FLATTS PH — Books worth finding.” A warm, knowledgeable indie bookshop: curated yet affordable, readable, personal, and trustworthy. Tone: conversational, clear, literary, never overclaiming or urgent/discount-heavy.

## Personas / jobs to be done

1. **Casual reader:** find a known book in seconds; see price/edition; understand next step.
2. **Collector / bundle buyer:** browse signed/rare or grouped titles and see what is *actually included*; avoid ambiguity about condition/edition.
3. **Genre explorer:** discover Filipino literature, historical literature, self-help, children's books, poetry, fiction; find relevant collections.
4. **Mobile social referral:** open a shared product link, scan quickly, add to cart with few taps.

## P0 / must-have

- Landing page with editorial brand story, high-value category navigation, featured and new-arrival shelves, clear Shop all CTA.
- Working responsive header, search, nav/mobile menu, cart count.
- Catalog with search, category chips, sort (featured / price low-high / price high-low / A-Z), optional max-price filter, no-results state, clear filters and item counts.
- Product detail page with title, author/collection, PHP price, category, mock condition/edition/inclusions, stock indicator, description, quantity control, add-to-cart, related books.
- Cart with add/update/remove, subtotal, empty state and persistent localStorage state (no PII).
- Demo checkout with contact/shipping form validations and visible non-live status; summary totals, optional clearly labelled *illustrative* delivery estimate with no invented fixed shipping price. No chosen real payment method. Demo completion confirms NOTHING was ordered or paid.
- About, Contact, Shipping, Returns and Privacy placeholder pages to reserve trust/policy architecture without inventing real facts.
- Accessibility, responsive design, clear focus and feedback, basic SEO metadata.

## P1 / optional if within one pass

- Featured collections (Filipino classics, Book Bundles, New Arrivals) and quick-view modal.
- Wishlist as local-only, optional; do not prioritize over cart completeness.
- Light product card hover effects and tasteful page transitions.

## Explicitly out of scope

Accounts, wishlist sync, real checkout, GCash/Maya/credit card/COD integration, Shopee inventory/orders migration, shipping API/rate calculation, chatbots, seller CMS, admin portal, automated invoices, coupons, fake reviews, contact submission backend, email capture backend, analytics tracking, customer database.

## Customer journey

Discover (`/`) → browse/search (`/shop`) → select (`/shop/[slug]`) → add to cart (`/cart`) → sample checkout (`/checkout`) → **DEMO confirmation** (`/checkout/complete`).

## KPIs for future real launch (do not fabricate MVP analytics)

Catalog-to-product clickthrough, add-to-cart rate, checkout start/completion, direct-order share vs marketplace, average order value, contribution margin after payment/shipping/service costs, returning customers. MVP may use manual qualitative testing only.

## Copy examples (design inspiration, not promised facts)

- Hero eyebrow: “An independent bookstore in the Philippines”
- Hero H1: “Good books. Great finds. A shelf of possibilities.”
- Hero body: “Explore Filipino classics, stories to get lost in, thoughtful nonfiction, and book collections picked for curious readers.”
- Primary CTA: “Explore the shelves”
- Secondary CTA: “Shop Filipino literature”
- Featured shelf: “Books worth a closer look”
- Collections: “Find your next chapter”
- Demo: “Preview store · Sample prices · Checkout is not live”

## Source confidence

Product titles and displayed sample prices below are transcribed/adapted from uploaded Shopee screenshots, not live synchronized inventory. Some screenshots truncate full listing titles and condition data; keep exact listing facts owner-editable. Do not claim that a product is signed/authentic/new unless an owner-supplied listing confirms it.
