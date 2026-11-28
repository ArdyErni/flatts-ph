# 04 — Technical architecture and data contract

## Stack decision

First inspect the repository and keep an already-working stack where reasonable. If greenfield:

- Next.js App Router, React, TypeScript
- Tailwind CSS (custom tokens via CSS variables)
- `lucide-react` for icons
- Local `data/mock-products.json` consumed by a typed mock product adapter
- React Context + reducer or a light custom hook for cart, persisted **only** to localStorage
- No database, server actions, APIs, OAuth, analytics or external SDKs

## Suggested structure

```
app/
  layout.tsx  page.tsx  globals.css
  shop/page.tsx  shop/[slug]/page.tsx
  cart/page.tsx  checkout/page.tsx  checkout/complete/page.tsx
  about/page.tsx  contact/page.tsx
  policies/shipping/page.tsx  policies/returns/page.tsx  policies/privacy/page.tsx
components/
  SiteHeader.tsx SiteFooter.tsx DemoBanner.tsx
  ProductCard.tsx BookCoverPlaceholder.tsx ProductGrid.tsx
  CategoryNav.tsx ShopFilters.tsx CartLine.tsx CartProvider.tsx
  CheckoutDemoForm.tsx Toast.tsx
lib/
  catalog.ts  currency.ts  cart.ts  validators.ts
public/
  images/ (only verified/approved photos)
data/
  mock-products.json
```

## Product data schema

Each product must have:

```ts
type Product = {
  id: string;
  slug: string;
  title: string;
  author: string;
  categoryId: string;
  pricePHP: number; // peso integer; representative screenshot sample only
  featured: boolean;
  isNewArrival: boolean;
  stock: number; // fake stock for demo; not synced
  coverTheme: string; // generate typographic mock art
  badge?: string;
  description: string;
  condition: 'Unverified — check listing';
  edition: 'To be confirmed';
};
```

Use a small typed `categories` array based on screenshot categories:

```
philippine-literature
historical-literature
self-help
poetry
fiction
childrens-books
book-collections
classics
```

If a screenshot product plausibly spans several categories, use one primary category and optionally category tags. Never claim inferred author, condition, binding, authenticity or inventory as verified.

## State and storage

Use key `flattsph.demo.cart.v1`, value JSON array `{productId, quantity}` only. Defensive parsing. Clamp quantity to 1..product.stock, remove unknown IDs and sold-out IDs. Initialize client-only storage after hydration. Checkout form values must remain component memory and must not enter localStorage, sessionStorage, URL, fetch or logs.

## Utilities

- Currency: `new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 }).format(value)`
- Stable slug routing and unknown ID handling.
- Search: normalized lowercase `title + author + category`; sort after filter.
- No real tax, shipping or discounts calculations; subtotal = sum of sample product prices × sample quantities.

## Test guidance

If testing framework already exists, add focused unit/e2e tests. At minimum check catalog filtering, price ordering, currency, quantity bounds, localStorage corruption, cart persistence, checkout no-PII persistence and demo-only completion. Run project check commands.

## Deployment

Static-friendly frontend and local mock data. No server environment variables required. Provide a README and state that a public production commerce deployment is **blocked** pending real checkout, order handling, shipping logic, legal disclosures and live product data.
