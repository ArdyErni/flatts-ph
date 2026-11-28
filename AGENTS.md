# Agent instructions — FLATTS PH

You are implementing the FLATTS PH **frontend-only bookstore MVP** in this repository. Treat the product, UX, and technical documents in `docs/` plus `data/mock-products.json` as the source of truth. Treat `design-preview.html` as the primary visual reference; implement idiomatically in the actual app rather than copying its monolithic code.

## Mission

Build a high-quality, responsive direct-to-consumer bookstore storefront that differentiates FLATTS PH from the seller's current Shopee listing grid. The storefront is a **demo** and must not simulate having successfully placed a real order.

## Non-negotiable constraints

- **No backend, no database, no auth, no API keys, no third-party checkout.** Use local mock data and browser localStorage for a demo cart only.
- **No live order capture.** Checkout validates sample form inputs on the client and displays a clearly labelled **DEMO ONLY — No order was placed / No payment was collected** confirmation. Do not store customer name, phone, address, or payment info anywhere, including localStorage, logs, analytics, query parameters, or URL fragments.
- **No fake trust claims.** Do not display unverifiable ratings, review totals, shipping promises, authenticity certificates, sales counts, payment logos or platform partnerships. Shop metrics from screenshots are historical reference only, not to be copied as site assertions.
- **No invented policy facts.** Contact, business address, shipping timeline/cost, returns, privacy, tax/business registration, payment methods and availability all require owner verification. Label unfinished content as placeholders, never imply policy is active.
- **Product data is sample data**; show a persistent, visible “Demo storefront · Sample products/prices · No purchases processed” note in demo context. Do not silently treat sample inventory as real.
- Philippine storefront defaults: English UI, PHP currency (`Intl.NumberFormat('en-PH', {style:'currency',currency:'PHP',maximumFractionDigits:0})`), nationwide-discovery copy with no fixed shipping guarantees.
- Do not scrape Shopee or hotlink product photos. Use provided local/approved assets if the repo has them; otherwise implement tasteful cover-art placeholders that are visibly mock.
- Inspect the existing project before changing configuration. Preserve functioning conventions where possible. If greenfield, use Next.js App Router + TypeScript + Tailwind CSS + lucide-react and avoid unnecessary dependencies.
- Prefer semantic HTML, keyboard accessibility, focus visibility, responsive layout, performant image and state handling; respect `prefers-reduced-motion`.

## Required routes

`/` home; `/shop` catalog with query parameters; `/shop/[slug]` product; `/cart`; `/checkout`; `/checkout/complete` demo confirmation; `/about`; `/contact`; `/policies/shipping`; `/policies/returns`; `/policies/privacy`. A basic not-found state is required.

## Components & interactions

Top demo notice, editorial hero, persistent header with logo/search/nav/cart count, mobile nav/menu, category pills, editorial product cards, product grid, product details, quantity stepper, add-to-cart feedback, cart page/drawer, order summary, checkout demo, informational footer. Functional browsing/search/category/sort/price/filter/cart/checkout demo, never decorative-only controls.

## Visual direction

Use the design tokens in `docs/02_DESIGN_SYSTEM.md`: warm paper, deep botanical green, orange-coral CTA, editorial serif + modern sans; spacious, polished, book-forward, image-first. The preview HTML is for intent/structure and may be elevated, but not discarded.

## Definition of done

- Every required route works and has a sensible empty state.
- Search, category filter, sorting, quantity controls and cart add/remove/update work.
- Cart persists across reload using localStorage; personal checkout data does not persist.
- Mobile at 375px, tablet at 768px, desktop at 1440px are usable with no overflow.
- Functional keyboard support: labels, focus, tab order, Esc close on dialog, modal focus management, heading hierarchy; no inert CTAs.
- Checkout can only end in demo confirmation, never an implied actual purchase.
- No runtime console errors; lint/typecheck/build pass if scripts exist. If running commands is impossible, say precisely what was not verified.
- Include a clear README with install/run commands, architecture, explicit mock limitations and how to replace the sample catalog.

## Work style

Implement complete screens rather than stubs. Avoid asking for design decisions that are already specified. Clearly mark genuinely owner-dependent copy and photo data. When finished, provide file summary, runnable commands, tests performed, and outstanding real-commerce blockers.
