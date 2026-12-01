# Verification — November 30, 2026

## Scope

The UI checks below used a temporary local HTTP/SQLite fixture seeded from `db/seed.sql`. It is outside this repository and is NOT Supabase, PostgREST, hosted RLS verification, or final course evidence. No group database was changed. Hosted creation initially hit the two-active-free-project limit. After the user left the group organization, tonevault-individual was created in the selected personal organization at a quoted $0/month.

## Checks actually run

- `node --test tests/*.test.mjs`: **7 tests passed** after fixes. Tests cover literal server query parameters, invalid ID behavior, selected-ID results, HTTP errors, malformed product responses, missing configuration recovery and stock label boundaries.
- Browser startup initially failed because Babel resolves JSX module imports relative to the HTML page. The corrected path successfully renders the React app.
- Home showed three featured products; Catalog showed eight products with the new names and prices.
- Acoustic category filtering showed Yamaha FS800 and Taylor GS Mini Mahogany.
- Search for `zzzz-no-guitar` showed a zero-result state quoting the search; Clear search & filters restored eight products.
- Epiphone Casino detail showed stock zero and a disabled Currently sold out button.
- Detail ID `999999` showed Guitar not found, with a link back.
- Deliberate local HTTP 503 produced the rendered error and Retry. Restoring the test service and clicking Retry restored eight products.
- Chrome at **375 × 812**: Home, Catalog and sold-out Detail each reported `innerWidth=375` and `document.documentElement.scrollWidth=375`. No horizontal overflow.
- A fresh-origin browser tab with config.js temporarily removed showed the recoverable config error and Retry instead of a blank/loading-only page.
- Whole-project read-only review identified missing-config startup, literal asterisk semantics and malformed payload handling; these were fixed. Search now uses PostgREST `imatch` with escaped regex symbols; ordinary text remains a case-insensitive substring search. Hosted confirmation remains pending.

Local design screenshots in `docs/previews/` are previews, **not** the required Network/Console screenshots.

## Hosted verification completed

Project: `tonevault-individual` (`matzxijaelivfovxhkjt`), ACTIVE_HEALTHY, Singapore.

- Applied schema.sql as create_individual_storefront, then seed.sql; SQL confirmed products=8, orders=0 and order_items=0.
- All three tables have RLS enabled. The sole public policy is products SELECT to anon.
- SQL privilege checks: anon product INSERT/UPDATE/DELETE and order/order-item SELECT are all false.
- `node tests/live-check.mjs`: **8 live checks passed**. Real catalog, Acoustic category, case-insensitive Yamaha search, empty result, five special-symbol searches, sold-out detail, nonexistent detail ID and both private-table reads (denied with HTTP 401/403). Actual results are in live-checks.json.
- Stopped the temporary local data service and reloaded the app; Home displayed the three live products and no console errors.
- Supabase security advisor reported only two INFO notices: RLS enabled without policies on orders and order_items. This is intentional for this read-only assignment stage. [Advisor explanation](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy). No policies were added just to silence the notices.
- The browser-safe publishable key is stored only in ignored config.js, not in Git.

## Still required

- The student must review the AI-assisted reflection and predict-then-run disclosure.
- The student must make the unedited recording in their own voice and submit it on Canvas.
- The private repository needs instructor access or an explicit visibility change before grading.

## Final evidence and documentation

- Real DevTools screenshots captured: network-list.png (Response), network-headers.png (the same request's GET/query/HTTP 200), console-error.png (Console plus actual rendered offline error).
- Restored No throttling and clicked Retry: the two Acoustic guitars returned, then All guitars restored all eight.
- Predict-then-run was completed with explicit AI disclosure: predictions written first, then getProduct('2'), getProduct('7') and getProduct('1&select=*') executed; actual output pasted with comparison. The unmodified stdout is in predict-then-run-output.txt.
- reflection.md contains a 309-word factual draft answering all six questions. It needs the student's review, not fabricated claims of independent work.
- README is below 600 words. AIUsage.md includes build, hosted setup, evidence and writing assistance.
- The recording script was requested in chat only and has not been saved in the repository.

## Reference checked

Supabase Data API grants/RLS: https://supabase.com/docs/guides/api/securing-your-api

PostgREST matching operators: https://docs.postgrest.org/en/stable/references/api/tables_views.html

## December 1 final audit

See final-audit.md for the current requirement-by-requirement result and outstanding limitations. Fresh checks: 7 unit tests and 8 live API checks passed; SQL confirmed the active database, counts, RLS and read policy/grants. Browser checks reconfirmed live Home/Catalog/Detail, empty search with clear action, invalid-ID feedback and the disabled sold-out button. At 375x812, all three screen widths remained 375px. The View now consumes the computed stockLabel for styling and sold-out availability rather than repeating the stock thresholds. AIUsage.md again uses the assignment's required table. The selected video and coursework inventory remain unchanged at the user's request; neither is certified as meeting its literal requirement.
