# FLATTS PH — Books worth finding

A complete, responsive **frontend bookstore demo**, built from the handoff in `docs/` and `design-preview.html`. This is not a transactional store. **No order is placed, no payment is collected, and checkout details are not submitted or saved.**

## Run locally

Use Node.js 22.13+ (verified here with Node 24) and npm. No environment variables, API keys, account or external services are required.

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. On Windows PowerShell, use `npm.cmd` if script execution blocks `npm`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

`npm start` serves the built app. Stop a running production server before rebuilding its `.next` output.

## Routes and interactions

| Route                                                          | Experience                                                                                                                |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `/`                                                            | Editorial hero, category tiles, featured books, story panel and sample new arrivals                                       |
| `/shop`                                                        | Search by title/author/category; category and maximum-price filters; featured, ascending/descending price and A–Z sorting |
| `/shop/[slug]`                                                 | All 18 sample product pages, condition/edition/inclusions disclosures, stock limits and related titles                    |
| `/cart`                                                        | Persistent bag, per-line quantity/remove controls, accurate sample items subtotal and empty state                         |
| `/checkout`                                                    | Client-only, multi-section form with inline validation and no payment fields                                              |
| `/checkout/complete`                                           | Explicit DEMO ONLY confirmation; no receipt, order ID or delivery promise                                                 |
| `/about`, `/contact`                                           | Provisional positioning and prominent owner-verification placeholders                                                     |
| `/policies/shipping`, `/policies/returns`, `/policies/privacy` | Drafts for owner review, not active business policies                                                                     |
| Unknown page or product                                        | Accessible not-found screen                                                                                               |

Catalog parameters: `q`, `category`, `sort=featured|price-asc|price-desc|title`, `maxPrice` (integer PHP, including zero). Filters combine, survive refresh, and support browser history. At smaller widths, filters and navigation use native modal dialogs with keyboard containment, Escape close and focus restoration.

## Architecture

- Next.js App Router, React, strict TypeScript, Tailwind CSS and Lucide icons.
- `app/`: routes, page metadata, loading/error/not-found states and responsive token-based styles.
- `components/`: shared header/footer, native dialogs, book artwork/cards, catalog, stock controls, cart, summary, checkout and informational layouts.
- `lib/catalog.ts`: typed adapter for the JSON catalog, categories, filtering and peso formatting.
- `lib/cart.ts`: defensive parsing/normalization and sample subtotal calculation.
- `components/CartProvider.tsx`: client-only hydration, cart state, storage synchronization and live feedback.
- `lib/validators.ts`: client form rules; checkout values exist only in the form component.
- `tests/`: focused unit and production-browser tests.
- Fonts are bundled locally from Fontsource (Fraunces and DM Sans). Covers are CSS/typographic mock illustrations, not publisher artwork or listing photos. Reference screenshots remain reference files only.

All known pages/products are prerendered at build time. Next serves the frontend; there are no application API routes, server actions, database, auth, analytics or payment/order integrations. Demo metadata disables indexing until the owner replaces the sample content and approves launch. No canonical domain or offer/review structured data is invented.

## Storage and demo boundaries

- The only persistent app data is `flattsph.demo.cart.v1`: an array of `{ productId, quantity }` in localStorage. Unknown/sold-out IDs are removed, duplicates merge, extra fields are stripped and quantities clamp to mock stock. Corrupt storage becomes an empty bag. If storage is blocked, the bag works in memory and a notice explains that persistence is unavailable.
- Refresh preserves the bag. Other open tabs synchronize storage changes. The bag does not reserve stock or change the catalog.
- Use fictional checkout details. Name, email, phone, address and notes remain in memory; they do not enter localStorage, sessionStorage, cookies, URLs, logs or network submissions. The form clears on navigation, completion and refresh; page lifecycle handlers also clear retained documents. Browser extensions/autofill and hosting access logs are outside the app’s control.
- Successful validation sets only an in-memory completion flag. Direct or refreshed visits to the completion page truthfully describe a preview when no flag exists. **The sample bag is retained after completion** for repeat demos.
- Shipping is “Not calculated — demo only.” All totals are items subtotals, not final payable amounts. No taxes, discounts, shipping promises or payment methods are fabricated.
- Sample popularity badges are deliberately omitted because “popular” or “reader favorite” would imply unverified trust claims.
- Contact details, founding history, legal/business information and policy terms remain marked placeholders. The external Shopee URL comes from the handoff, is a reference only, and is not synchronized or independently verified here.

## Catalog and artwork replacement

`data/mock-products.json` is authoritative for this demo. Preserve unique, stable `id` and `slug` values and the documented fields in `docs/04_TECH_AND_MOCK_DATA.md`. Categories and cover themes are mapped in `lib/catalog.ts` and `app/globals.css`. Adding a sample record automatically adds its generated product route at the next build.

Before using genuine inventory, the owner must verify titles, authors, ISBNs/editions, condition, bundle contents, prices, stock and image permissions. Add approved local photos under `public/images/`, extend the typed adapter and replace the `BookCover` artwork with appropriate image rendering and alt text. Do not crop the marketplace reference screenshot into merchandise photos or hotlink third-party images. Keep demo labeling until real commerce is separately implemented and accepted.

## Browser QA

```sh
npm run build
npm run test:e2e
```

The Playwright configuration uses installed Google Chrome and starts/stops the built frontend on port 3100. Chrome must be installed; alternatively remove `channel: "chrome"` from `playwright.config.ts` and run `npx playwright install chromium`. Browser checks exercise production routes, filters/history, stock, cart persistence and recovery, checkout validation, no-PII storage/network behavior, mobile dialogs, automated axe accessibility checks and overflow at 375/768/1440px. Screenshots are saved under `artifacts/qa/`; failures retain traces under `test-results/`.

Automated accessibility checks supplement manual keyboard testing; they do not establish complete assistive-technology coverage. Physical mobile devices and Safari/Firefox need separate acceptance. See `docs/IMPLEMENTATION_QA.md` for recorded local results.

## Before any real sale

Real commerce remains blocked pending all of the following, under separate approved scope:

1. Owner-approved branding, product facts, rights-cleared photos, real prices and reconciled inventory, including a stock source/reservation plan across sales channels.
2. Verified business identity, address, contacts, support/complaint handling and business/tax disclosures.
3. Approved shipping coverage, couriers, rates, fulfillment, tracking, returns, cancellations and refund processes.
4. Real order handling and durable records, a selected payment or explicitly managed order workflow, receipts/invoices and customer notifications.
5. Secure server-side data handling, validation, access controls, privacy/retention rules, operational monitoring and professional legal/privacy review.
6. Production hosting/domain configuration, security and accessibility acceptance, integration failure testing and an owner-approved release.

No deployment, live checkout, real order, payment, historical-order import or Shopee inventory migration is performed by this implementation. The original handoff in `docs/` remains intact.
