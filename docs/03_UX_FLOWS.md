# 03 — Routes and UX behavior contract

## `/` — Home

- Header/demo strip; split editorial hero; search affordance; genre/collection tiles; featured shelf and new arrivals seeded from local data; About/story section and footer.
- `Explore the shelves` → `/shop`; `Shop Filipino literature` → `/shop?category=philippine-literature`; category cards filter by route; featured card routes to detail.
- Show sample data notice in header or footer AND near pricing/checkout enough to avoid confusion.

## `/shop` — Catalog

- Query params supported: `q`, `category`, `sort` (featured | price-asc | price-desc | title), `maxPrice` (optional integer PHP).
- Search matches title, author and category case-insensitively; trim whitespace. URL should reflect active search/filter state. `Clear all` resets and is keyboard usable.
- Page heading updates for category/search; active filter count; result count and no-results CTA.
- Sort controls truly reorder. Price maximum truly filters. Out-of-stock products can be displayed but cannot be added.
- Mobile filter control opens a dialog/sheet with apply/reset controls.

## `/shop/[slug]` — Product detail

- Show mock artwork, category/author/title, price PHP, transparent sample status, condition/edition as `Please verify before ordering` when not known, listed contents/description and availability marker.
- Quantity minimum 1 and maximum mock stock; if out of stock disable purchase and show “Unavailable in demo.”
- `Add to bag` updates cart + counter + toast. Include “View bag” route.
- Similar products from same category; no fake reviews.
- Invalid slug → accessible 404 + Back to shop.

## `/cart` — Bag

- Empty: illustration/heading “Your book bag is empty” and Explore books link.
- Populated: artwork, product title, unit price, quantity stepper, remove button, item total, subtotal. Clamp quantities at mock stock; reflect inventory disclaimers.
- Refresh preserves only `{productId, quantity}` in localStorage. Handle corrupted/old values safely; drop unknown IDs.
- `Continue shopping` returns to `/shop`; `Preview checkout` → `/checkout`.

## `/checkout` — Demo checkout, no processing

- Cart empty → return to `/cart` and informational empty state.
- Form sections: contact (first/last name, email, mobile), shipping address (street, barangay, city/municipality, province, postal code), optional notes. Mark clearly these entries are NOT submitted or stored. Use sample placeholders, required fields and meaningful inline validation.
- Right rail/bottom order summary uses live cart subtotal. Shipping row says `Not calculated — demo only`; grand total should be labelled `Items subtotal` or `Illustrative total excluding shipping`, not a final payable amount.
- Do not collect card numbers, bank account numbers, GCash PINs or payment details. Display a neutral “Payment setup required before launch” informational block if desired.
- Final button label `Complete demo checkout` (not `Pay now`, `Place order`). Its validation is client-side and transitions to `/checkout/complete` with session-only demo success, never via network.

## `/checkout/complete` — No purchase made

- Clear banner: “Demo complete. No order was placed, no payment was collected, and your details were not saved.”
- Optionally clear cart after demo completion; define and implement consistently (preferred: **keep** cart for demo reruns, explain it remains). No order IDs, invoice numbers, tracking status or shipment promises.

## About / Contact / policies

- `/about`: brand positioning and supported collection types, without fake founding dates or owner biography.
- `/contact`: owner contact method placeholders; optional link to known Shopee store (read-only external reference) as a fallback while building the site. DO NOT present Shopee as the direct-sales checkout channel.
- `/policies/shipping`, `/policies/returns`, `/policies/privacy`: clear `Draft for owner review` banners. Do not assert specific rates, times, guarantees or handling processes as fact; do not launch with placeholders.

## Global

- Navigate via real links; no dead-end nav elements.
- All displayed money is PHP.
- Desktop and mobile menus work; dialogs are accessible.
- No newsletter sign-up unless integration is wired; no fake confirmation of messages being sent.
