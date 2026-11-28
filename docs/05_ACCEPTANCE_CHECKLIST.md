# 05 — Acceptance checklist and demo QA

## Visual & responsive

- [ ] At 1440px: editorial hero and four-up product shelf are elegant, readable, evenly spaced.
- [ ] At 768px: cards and header adapt, search and filters remain usable.
- [ ] At 375px: no horizontal scroll, small text remains legible, primary CTA and cart easy to tap.
- [ ] Palettes/type/spacing from design system are applied consistently; no generic default landing page styling.
- [ ] Placeholder cover art is attractive but clearly mock; no unauthorized or broken hotlinked images.

## Functionality

- [ ] Header logo/home, shop nav, category links, About, cart all navigate correctly.
- [ ] Search supports partial and case-insensitive matches; query persists in URL.
- [ ] Category filter, price filter and sort produce correct results and can be reset.
- [ ] Empty search has helpful messaging, not blank page.
- [ ] Product pages are accessible at direct URLs and unknown slugs have 404.
- [ ] Quantity is limited to mock stock, no zero or negatives.
- [ ] Add-to-bag, modify, remove and cart counter work; refresh preserves cart.
- [ ] Corrupt localStorage does not crash app; unknown items removed.
- [ ] Empty cart and sold-out states are handled.
- [ ] Checkout form has field validation, explicit demo warning and no card/bank inputs.
- [ ] Demo complete clearly says no payment/order and shows no fake receipt/tracking number.
- [ ] No personal checkout details saved to storage, URLs or submitted via network.

## Accessibility, code quality

- [ ] Keyboard Tab order, focus rings, button labels and form errors are comprehensible.
- [ ] Search/filter/cart/dialogs work by keyboard; Esc closes dialogs.
- [ ] Reduced-motion preference respected.
- [ ] Semantic landmarks and image alternative text / placeholder descriptions present.
- [ ] No severe console errors/warnings, hydration mismatches or broken links.
- [ ] `lint`, `typecheck`, `build` and available tests run successfully (or limitations reported).
- [ ] Repo README explains mock status, setup, replacement data, and future real-commerce tasks.

## Demo scripts for owner review

**A: Filipino classics discovery** → Click Filipino Literature → open Noli & El Fili set → add to bag → view subtotal.

**B: Search-to-checkout** → Search “Palmistry” → open product → add to bag → complete validated demo checkout → confirm “No order placed.”

**C: Mobile comparison** → Mobile 375px → open navigation → filter Book Collections → sort price → add two items → edit quantities → revisit page / verify cart persists.

**D: Defensive cases** → Search gibberish, add a product marked sold out, enter incomplete checkout address, refresh checkout, clear cart.

## Non-acceptance conditions

Reject if agent ships a generic template, fake payment confirmation, unsupported claims, a page full of non-working buttons, a Shopee clone, or UI that depends on an unavailable backend.
