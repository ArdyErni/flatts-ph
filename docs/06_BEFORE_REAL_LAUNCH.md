# 06 — Owner decisions and blockers before real transactions

The prototype's goal is **visual and customer journey validation**. Real direct sales require business and operational decisions, not merely removing the demo banner.

## Business decisions to confirm

1. **Brand assets:** correct registered/trading name, preferred logo, approved photos/covers and copyright permissions, About story, contact details.
2. **Catalog migration:** final SKU list, exact titles, editions/ISBNs where available, actual condition, inclusions for bundles, real price, current stock, approved pictures. Avoid scraping/hotlinking Shopee.
3. **Inventory truth:** single source of stock if selling simultaneously on Shopee and your site; reserve stock/avoid overselling, especially unique and signed items.
4. **Payments:** choose a real provider or an explicitly managed manual-order workflow; understand transaction fees, settlements, refunds and fraud. “Lower commission” does not mean zero payment/shipping/support costs.
5. **Fulfillment:** coverage, serviceable areas, courier contracts, order handling, packing, returns, tracking and shipping calculation.
6. **Customer support:** verified email/mobile, business address, complaints/contact flow, response service level.
7. **Accounting/legal/privacy:** real invoices/receipts, business/tax registration, policies, consent and data privacy, secure handling of personal information.
8. **SEO/marketing:** domain, redirects, analytics with privacy controls, social links, Shopee-channel migration messaging that does not violate applicable platform rules.

## Philippine compliance (verify with a local professional before live launch)

Philippine Republic Act No. 11967 (Internet Transactions Act of 2023), Section 23, includes obligations for e-retailers such as display of prices, business name/address/contact on the homepage, data privacy safeguards, receipts/invoices and a complaint-redress mechanism. Also review the Data Privacy Act and Consumer Act. The BIR's RMC No. 38-2026 prescribes online display of a BIR Registration Seal Badge; obtain and display the business's *actual* badge when applicable and do not fabricate one. No business facts or government seals are included in this demo.

Official references:
- RA 11967: https://lawphil.net/statutes/repacts/ra2023/ra_11967_2023.html
- DTI E-Commerce: https://ecommerce.dti.gov.ph/related-laws-policy-issuance/
- BIR RMC 38-2026 digest: https://bir-cdn.bir.gov.ph/BIR/pdf/RMC%20No.%2038-2026%20Digest.pdf
- BIR taxpayer guide for online sellers: https://bir-cdn.bir.gov.ph/BIR/pdf/TAXPAYERS%20GUIDE%20FOR%20ONLINE%20SELLERS.pdf

## Recommended phase progression

**Phase 0 (this bundle):** frontend concept + demo catalog and checkout.

**Phase 1:** replace mock content and photos, approved merchant details, shipping/returns/privacy policies; real inventory management plan.

**Phase 2:** payment or manual-order handling + server-backed order records, fulfilment + notifications + invoicing. Security, error handling and actual legal readiness.

**Phase 3:** channel synchronization, analytics, lifecycle communication, improved margin tracking.

Do not confuse simulated cart/checkout success with a real order. Until Phase 2 is fully operational, the public site should either remain clearly preview-only or have an explicitly separate, truthful, owner-operated purchase path.
