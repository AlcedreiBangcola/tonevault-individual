# Reflection

1. **What does Row Level Security do that hiding the key does not?**

Hiding the key is not enough because someone can still find it in the browser's DevTools. RLS controls what they can actually access in the database. In ToneVault, visitors can read the products, but they cannot access the orders or order items.

2. **Why does the computed field belong in the ViewModel?**

The database already stores the stock number, so there is no need to save a separate label. The ViewModel turns that number into something easier to read, like "Only 2 left." This also keeps the View focused on displaying the result instead of deciding what the label should say.

3. **Why is 200 with an empty array correct for a search with no matches?**

The search still worked; it just did not find any matching products. That is why 200 makes sense even if the response is an empty array. The page should show that there are no matches and let the user clear the filters.

4. **Which state was hardest, and what did it show?**

The error state was the trickiest part because showing a message is only part of it. Retry also has to send a new request, and an old request should not replace newer results. It helped me understand why the ViewModel handles loading, errors and retry together.

5. **Which files hold the three layers?**

`src/CatalogModel.js` handles the requests to Supabase and checks the responses. `src/CatalogViewModel.js` handles the page state and computes the stock label. `src/Catalog.js` is the View, which displays the Home, Catalog and Detail screens using what the ViewModel provides.

6. **What is worse than the group's GC2 build?**

This version only lets people browse the guitars and view their details. Our group version also has checkout and order creation. So even though this version is simpler, someone who wants to buy a guitar cannot finish a purchase here.
