# 02 — Visual design system / UI specification

## Concept: “The Reading Room”

Not a Shopee clone. An editorial independent bookstore with warm paper surfaces, lush botanical green, generous whitespace, inviting book-cover visual art, and a crisp purchase flow. Think bookshop window display, not flash-sale dashboard.

## Palette

| Token | Hex | Use |
| --- | --- | --- |
| `--ink` | `#1B2924` | Main body text, headings |
| `--pine` | `#234A3C` | Nav, dark CTA, brand |
| `--deep-pine` | `#18382E` | Hero dark gradient, hover |
| `--paper` | `#F8F6EF` | Whole page background |
| `--cream` | `#F0EBDD` | Soft panels and inputs |
| `--white` | `#FFFEFB` | Product card surfaces |
| `--copper` | `#CB6B43` | Primary warm action accent, highlights |
| `--copper-dark` | `#AE4F2D` | Hover states |
| `--sage` | `#C8D5C3` | Chips, subtle decorative fills |
| `--muted` | `#65736B` | Secondary text |
| `--border` | `#DEDCD1` | Hairline separators |
| `--danger` | `#B44343` | Form error / unavailable |

Maintain WCAG AA contrast for text, especially copper on white/cream. Use dark ink for small text and reserve copper for larger/accent interactions.

## Typography

- Display/headings: `Fraunces`, or `Georgia` / system serif fallback.
- Body: `DM Sans`, or `Inter` / system sans fallback.
- H1 desktop ~64–76px / mobile ~40–48px; H2 36–44px / mobile 30px; card title 15–17px; body 15–16px; label 12px uppercase with tracking.
- Use human sentence case; not all-caps catalog headlines or overwhelming promotional labels.

## Grid / spacing

- Max content width: 1240px; gutters 24px desktop, 16px mobile.
- Desktop catalog: 4 items per row at wide view; tablet 3 or 2; mobile 2 cards with readable titles and prices.
- Spacing rhythm: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px.
- Card radius 16px, field radius 12px, pill radius 999px; subtle borders not heavy shadows.
- Sticky desktop header after the announcement strip; filter sidebar on wide catalog, collapsible button/drawer on mobile.

## Signature composition

1. **Announcement ribbon**: subdued pine field, small “Preview storefront · This checkout is not live” text. It must be visible in demo.
2. **Header**: simple FLATTS wordmark with tiny book icon; centered or expandable search; `Shop`, `Filipino Literature`, `Book Bundles`, `About`; cart with count. Mobile: logo, search icon/inline search, cart and menu.
3. **Hero**: split editorial layout; left serif title + short paragraph + copper CTA; right layered illustrated book-cover still life on dark pine. Optional eyebrow `A little bookstore for every kind of reader`.
4. **Trust-through-clarity strip**: three neutral facts (“Curated genres”, “Book bundles”, “Book details up front”) instead of unsupported promises like nationwide free shipping.
5. **Category cards/chips**: six collections with soft tinted abstract book illustrations, concise labels and route actions.
6. **Product shelves**: section title, explanatory line, View all link, 4-column book grid. Each card includes cover-art area, category, name, short title/author, price and `Add to bag` button.
7. **Story block**: founder-independent bookstore positioning without invented founding story.
8. **Footer**: shop links, help/policies, contact placeholder, demo notice.

## Component states

- Search: idle, focused, typed, submitted, clear, no matches.
- Card: normal, hover, keyboard focus, sold out (button disabled), added toast.
- Product detail: loading/not-found, quantity >0 up to mock stock, added feedback, related.
- Cart: empty / items / remove / quantity changed; accurate subtotal; accessible live status.
- Checkout: pristine / validation errors / demo complete. PII must stay in in-memory form only; reset upon leaving.
- Dialog/drawer: backdrop, Esc closes, close icon, focus trap / restore, scroll lock.

## Imagery

Use genuine owner-supplied listing photos once available. Until then, use distinct, tasteful generated **typographic mock cover art** with book-spine compositions; label as sample visuals. NEVER use low-resolution screenshot crops as final merchandise photography, scrape marketplace assets, or suggest a fake publisher cover is an accurate product photo.

## Desktop vs mobile

- 1440: strong split hero, 4-card product grid, whitespace, in-view search.
- 768: hero stacks or compresses, 2/3-card catalog, responsive nav, large tap targets.
- 375: column hero, 2-card grid (or one if long names cause overflow), button and bag icon easy to tap, no horizontal scrolling.

## Motion

Fast 120–220ms interactions; hover lift 2px or image zoom <=1.03; no autoplay or parallax. Respect `prefers-reduced-motion: reduce`.

## Accessibility

Semantic nav/main/section/footer; skip link; labelled search, buttons, quantity; 44px targets on mobile; clear focus ring; text alternatives; no status conveyed by color alone.
