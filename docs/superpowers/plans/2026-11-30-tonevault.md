# ToneVault Individual Implementation Plan

> **For agentic workers:** Execute inline with superpowers:executing-plans. The user authorized the build and requested new listings/prices and a simple, distinct design.

**Goal:** A separate, simple ToneVault guitar storefront meeting the individual assignment.
**Architecture:** React 18 CDN scripts, native JS modules, JSX transformed in-browser by Babel. CatalogModel owns REST; CatalogViewModel owns hooks/state and the single stockLabel computed field; JSX draws Home, Catalog and Detail.
**Tech Stack:** React 18.3.1, ReactDOM 18.3.1, Babel standalone 7.26.4, CSS, Python HTTP server, Supabase REST/Postgres.
**Spec:** ../specs/2026-11-30-tonevault-design.md plus user's updated direction: all-new listings and prices, simple off-white/navy/blue design.

## Global Constraints
- No npm, build step, Next.js, copied group implementation, checkout, or deployment.
- Three tables; eight new listings, one stock 0 and one stock 1; all prices are demo asking prices.
- RLS on every table; products public read only, private orders inaccessible.
- Real loading/empty/error/retry/ready, invalid-ID handling and a 375px layout.
- Never fabricate screenshots, observations, personal reflections or voice recordings.

## Review Focus
- Overlapping searches must not replace current results with stale responses.
- Invalid detail IDs produce not-found; no unfiltered catalog fallback.
- Reserved search symbols must not broaden the backend query.
- Network failure must preserve a usable retry; malformed results must show error.
- Missing config must show recovery guidance and never a fake live catalog.

### Task 1: Database and model
**Files:** db/schema.sql, db/seed.sql, src/CatalogModel.js, config.example.js, tests/model.test.mjs.
**Interface:** listProducts({search,category,limit},signal) -> Promise<Product[]>; getProduct(id,signal) -> Promise<Product[]>.
- [ ] Write and run failing tests covering query encoding, invalid IDs, HTTP failure and malformed data.
- [ ] Implement REST access and SQL with grants/RLS; run tests to green.
- [ ] Create separate live project only after organization selection and allowed cost; seed and verify public reads and private tables.

### Task 2: React app and visual design
**Files:** index.html, styles.css, src/CatalogViewModel.js, src/Catalog.js, assets/*.svg, tests/viewmodel.test.mjs.
**Interface:** useCatalog(options) -> {state,products,message,retry}; useProduct(id) -> equivalent; stockLabel computed only in ViewModel.
- [ ] Write and run a failing stock-label test; implement the hook and computed field.
- [ ] Build responsive Home, Catalog, Detail and hash navigation; add accessible search, filters and retry controls.
- [ ] Verify browser flow, no matches, invalid ID, sold out, mobile width, real failure and retry, and stale search cancellation.

### Task 3: Evidence and handoff
**Files:** README.md, AIUsage.md, reflection.md, docs/predict-then-run.md, docs/verification.md, docs/submission-checklist.md.
- [ ] Write honest setup/submission documents and worksheet prompts; record checks actually performed.
- [ ] Review whole project, run all tests and browser checks; initialize a separate Git repository.
- [ ] Open preview and report remaining user-only recording/reflection/DevTools evidence or database prerequisites.
