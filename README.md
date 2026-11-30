# ToneVault — Individual Storefront

An individual version of ToneVault, a guitar storefront for ITMGT 45.03. It has a simple off-white, navy and blue design and eight new listings/prices, separate from the group's Next.js implementation.

## Run

1. Create your own free Supabase project. In its SQL Editor, run `db/schema.sql`, then `db/seed.sql` on a blank database.
2. Copy `config.example.js` to `config.js`. Fill in the project URL and **publishable** key from Supabase's Connect dialog. Never use a secret/service-role key. `config.js` is ignored by Git.
3. In this folder run `python3 -m http.server 3045 --bind 127.0.0.1`.
4. Open `http://127.0.0.1:3045`. Do not double-click the HTML file. After changing config, open a fresh tab or hard-refresh to avoid cached modules.

No npm or build step. React/ReactDOM 18.3.1 and Babel standalone 7.26.4 load from a CDN. Fonts load from Google Fonts; local fallbacks work if fonts fail. Internet access is needed for the CDN scripts and database.

## Screens and architecture

- Home: proposition, three featured listings and Browse navigation.
- Catalog: live list, debounced name search and category queries.
- Detail: separate request by ID, with a not-found state.
- `src/CatalogModel.js`: configuration, REST parameters, `fetch`, response validation.
- `src/CatalogViewModel.js`: React hooks, request state, cancellation, Retry and exactly one computed field: `stockLabel`.
- `src/Catalog.js`: JSX views and page entry/navigation. It contains no fetch calls.

Every fetching screen handles loading, empty, error with Retry and ready. Stock labels are computed from stock: zero = Sold out, one to three = Only N left, four or more = In stock.

## Database

`products` holds eight guitar listings. `orders` and `order_items` exist and remain empty for this stage. All three tables enable RLS. Anonymous users can SELECT products; client access to order tables and product writes is revoked. Schema includes identity IDs, constraints and foreign keys.

## Limitations and completion status

This is a read-only catalog, without checkout, login or payments. Listing names are real guitar models, but prices and stock are proposed coursework inventory values, not verified market quotes or an actual seller's stock. Confirm these match the instructor's expectation of real business inventory before submission. Original schematic illustrations are explicitly labeled and do not claim to be product photographs.

Hosted Supabase is connected to your separate tonevault-individual project. Eight live API checks pass, including filtering, details, empty results and private-table access denial. See `docs/evidence.md` for real DevTools screenshots and `docs/submission-checklist.md` for the remaining handoff. Review the AI-assisted reflection and predict-then-run answers. Make the unedited recording in your own voice. The source/evidence submission is on `main`, tagged `ia-b-v1.0`. The repository is private; give the instructor access before submitting. Submit the recording separately.

Optional developer checks, if Node is installed: `node --test tests/*.test.mjs`; hosted checks: `node tests/live-check.mjs`. Node is not needed to run the storefront.
