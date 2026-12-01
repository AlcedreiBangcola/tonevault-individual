# Final submission audit

Checked December 1, 2026 against the Individual Finals assignment:
https://chivalrous-taleggio-c3e.notion.site/Individual-Finals-422f506894a38067aa8dd781b3bf5d5a

## Verified

| Requirement | Result |
| --- | --- |
| Separate personal repository and individual app | Personal tonevault-individual repository; React CDN, no npm/build step required |
| Three screens | Live Home with three featured products, Catalog with eight products, Detail by ID |
| Real database requests | Eight live API checks passed, including category/name filters, selected-ID detail, zero matches, and denied order reads |
| Three tables | SQL confirmed products=8, orders=0, order_items=0 |
| Database health | Personal Supabase project matzxijaelivfovxhkjt is ACTIVE_HEALTHY |
| RLS and grants | RLS true on all three tables; sole anon policy/grant is SELECT on products; no anon/authenticated grants on private order tables |
| Schema and seed | Both committed; unchanged from the SQL previously applied to the blank hosted project |
| Loading, empty, ready | Observed live in the browser; empty state includes the entered search and a clear action |
| Error and Retry | Existing genuine Offline/Console screenshot shows caught failure, rendered message and Retry; recovery was verified in the earlier evidence session |
| Invalid detail | Browser displayed Guitar not found for ID 999999 |
| Sold-out behavior | Epiphone Casino detail has Sold out label and disabled Currently sold out button |
| Phone layout | Fresh checks at 375x812: Home, Catalog and Detail all had document width 375, with no horizontal overflow |
| Architecture | Model owns requests/config; ViewModel owns hooks/state/stockLabel; View consumes stockLabel. Numeric stock-label thresholds removed from the View during this audit |
| Computed field | Exactly one added product field, stockLabel; label boundary unit test passed; styling matches ready/low/sold labels |
| Unit tests | 7/7 passed |
| README | 457 whitespace-separated words, below 600 |
| Reflection | Six answers, 309 whitespace-separated words, below 400; student review still needed |
| Predict then Run | Three inputs, predictions, exact recorded outputs, comparison; actual output block preserved |
| AI disclosure | Required five-column table restored, using ChatGPT as the tool name and one row per meaningful use |
| Config and secrets | config.js ignored, not tracked and absent from Git history; no secret-key-format matches found in tracked text; example config committed |
| Recording guide | Kept outside the repository, as requested |

## Remaining limitations and submission actions

1. Access: GitHub is PRIVATE and collaborator readback lists only the owner. Invite the instructor or choose a public repository before submitting a link. Neither action has been performed without the user's choice.
2. Drive access: the uploaded 1.2x recording is present, but permission readback shows shared=false and owner-only access. Share it with the instructor or allow link viewing before submitting that link.
3. Recording: source duration is 115.68 seconds; the selected edited 1.2x copy is 96.47 seconds. The assignment says unedited, own voice, no AI, maximum 90 seconds. At the user's instruction, leave the video unchanged. Recording compliance is not marked as passed.
4. Inventory: names are real guitar models, but the prices/quantities are coursework estimates. The user chose to retain them. The assignment asks for real peso prices and stock, so literal compliance cannot be certified.
5. Network evidence: docs/network-list.png shows actual JSON and the selected request, but the request name is truncated and HTTP 200 is shown in companion docs/network-headers.png. Both are unedited captures of the same request. For the strictest reading of the single-image requirement, retake network-list.png with query, status and JSON visible together.
6. Student review: read reflection.md and docs/predict-then-run.md and make sure the explanations reflect your understanding.
7. Canvas: submit the repository/tag link and recording. No Canvas submission has been made by the assistant.

## Release preparation

The ia-b-v1.0 tag is refreshed to the audited commit after all checks complete. The prior local tag is preserved as ia-b-v1.0-pre-audit for recovery. The submission ZIP is regenerated from the refreshed tag and excludes config.js and local recording guides.
