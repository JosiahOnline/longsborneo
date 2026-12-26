# Longs Borneo Christmas campaign

Only deploy the site via the normal build. Keep this folder outside dist.
The three JSON files are GA4 Data API runReport requests. They do not change the online account.
With read-only Analytics access, a numeric GA4 property ID (different from the stream ID) and a short-lived OAuth token in GA4_PROPERTY_ID and GA4_ACCESS_TOKEN, run `node analytics/reports.cjs`. Never put credentials in the repository.
The reporting period is 20 December 2026 through 8 January 2027, inclusive. Earlier visits cannot be recovered. To change dates edit reports.cjs and regenerate with `node analytics/reports.cjs --templates`.

In GA4 Explore you can also use each JSON file's dimensions as rows, Event name as columns, Total users and Event count as values, and filter Content group to the corresponding exact label. Use page_view users for visitors. Do not sum users across rows. Regular website uses enquiry_open. The promotion records book_now_hero, book_now_encounters and book_now_pricing for the three links, then generate_lead only on a valid WhatsApp handoff. Meta uses BookNowHero, BookNowEncounters, BookNowPricing and BookNowWhatsApp respectively. Earlier Meta reports may show Lead for the same handoff. Regular enquiries still use whatsapp_handoff. The reports retain book_now_click and whatsapp_handoff for older data. Only a received message establishes an actual enquiry. A paid booking must be confirmed separately.

## Ad links

Use the matching URL in campaign-links.csv for a single platform. For mixed Meta placements use the dynamic source rows with the source placeholder in Ads Manager URL parameters. Preview each placement and check the resolved source before launch. Only fb/facebook, ig/instagram and th/threads are mapped. Unrecognised placements are not attributed. Do not hard-code Facebook for a mixed campaign.
Assign each of your five UK audiences a stable set01 to set05 code. Record the matching audience names in your campaign notes. The alias london is also supported. Do not put customer details into links.
Example reference FB-FAM-LON means Facebook, family poster, London. FRI means friends, WIL means wildlife. SET01 to SET05 identify ad sets. UNK means missing or unknown poster or audience. LB04-XMAS means no Analytics consent or no recognised campaign link. References identify the link, not an individual or a confirmed sale. Shared links may retain their original label. GA4 session attribution can differ from a subsequent link clicked in the same session.
