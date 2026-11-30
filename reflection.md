# Reflection

1. **What does Row Level Security do that hiding the key does not?**

RLS enforces access rules inside the database, even when someone makes requests outside the website. A browser key can be inspected in DevTools, so hiding it cannot protect data. This project permits anonymous product reads while keeping orders and order items inaccessible.

2. **Why does the computed field belong in the ViewModel?**

`stockLabel` describes how stock appears on screen: Sold out, Only N left, or In stock. It belongs in `CatalogViewModel.js` because it is derived from the existing stock value. Storing both would duplicate information and could leave an outdated label when stock changes.

3. **Why is 200 with an empty array correct for a search with no matches?**

The database successfully processed the search, but no rows met its conditions. That is an empty result rather than a failed request. The interface therefore shows the search text and a clear-filters action instead of an error.

4. **Which state was hardest, and what did it show?**

Error recovery required the most coordination in this implementation. A request must fail into a readable message, Retry must issue another request, and an older request must not overwrite newer results. This shows why request state, cancellation and recovery belong together in the ViewModel. AI assistance and the verification performed are disclosed in `AIUsage.md`.

5. **Which files hold the three layers?**

`src/CatalogModel.js` builds REST queries, calls Supabase and validates responses. `src/CatalogViewModel.js` exposes React hooks for loading, results, errors, retry and the stock label. `src/Catalog.js` renders Home, Catalog and Detail using those values and actions.

6. **What is worse than the group's GC2 build?**

This version stops at browsing. The group version supports checkout and order creation, while this app cannot complete a purchase. It is simpler to inspect, but less useful for converting interested visitors into actual buyers.
