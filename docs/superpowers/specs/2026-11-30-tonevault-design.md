# ToneVault individual assignment design

Build a new, individual storefront for the ITMGT assignment. Keep the group's business idea and inventory data; write a separate implementation and use a separate Supabase project and personal GitHub repository.

## Approach

Use React loaded from pinned CDN scripts, plain CSS, and JavaScript modules served by Python's local HTTP server. This follows the assignment's no-npm, no-build requirement. Adapting the group's Next.js application would conflict with that requirement and its separate-code rule. A static mockup would fail the live-database requirement.

## Screens

- Home: ToneVault's vintage-guitar proposition, three featured listings, and Browse navigation.
- Catalog: live products, server-side name search and category filtering, links to detail.
- Detail: a fresh request by product ID, full product information, and a readable not-found screen.

Updated user direction: simple off-white, navy and muted blue visual style with original illustrative guitar artwork. Design for 375px phone width and desktop. Every fetch-driven screen handles loading, empty, failed with working Retry, and ready states.

## Data and code

Create products, orders, and order_items using the assignment's schema. Keep orders and order_items empty for this stage. Use eight different guitar listings and different peso asking prices, as requested by the user. Seed at least one sold-out listing and one low-stock listing; clearly document those demonstration stock values.

CatalogModel.js owns Supabase REST calls and imports local configuration. CatalogViewModel.js provides a React hook for request state, search/filter actions, retry, and exactly one computed stock-label field. Catalog.js renders the hook's values. Use corresponding simple Home and Detail modules as needed. Keep fetch out of views and DOM access out of ViewModels.

Enable RLS on all tables. Grant public SELECT and a SELECT policy on products only. Keep config.js ignored; commit config.example.js with placeholders. Use only the browser-safe publishable key.

## Evidence and handoff

Supply schema.sql, seed.sql, README under 600 words, an honest AIUsage.md, a reflection worksheet under the 400-word limit when answered, and predict-then-run instructions. Capture actual results and screenshots after the live app works; never prefill observations as if tests were run.

The student supplies personal reflection details and performs the unedited recording with their own voice, maximum 90 seconds. Finish with a personal GitHub repository and the ia-b-v1.0 tag. No deployment is required.

## Completion checks

Verify live catalog/detail reads, real query parameters, zero-result search, invalid ID, network failure and recovery via Retry, loading under throttling, mobile layout, sold-out behavior, layer separation, RLS restrictions, and reproducible database SQL. Record any remaining limitations honestly.

## Current access

The previous chats and local group repository were found. The connected Supabase account is accessible, but no individual ToneVault project is present. Check the quoted cost before creating a project; any nonzero cost needs the user's approval.
