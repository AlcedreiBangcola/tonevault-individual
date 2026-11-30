# DevTools evidence

Captured November 30, 2026 from the running app connected to the individual Supabase project, not the temporary local data fixture.

- [Network JSON response](network-list.png): the selected products request and actual JSON in the Response pane.
- [Network headers and status](network-headers.png): companion view of the same request showing its complete query string, GET method and HTTP 200. Kept separately so the query, status and JSON are readable without editing or compositing screenshots.
- [Console error state](console-error.png): DevTools Console beside the application's rendered message and Retry button after a real offline request failure.

For the error capture, DevTools Network was set to Offline and Acoustic was selected to make a fresh request. The ViewModel caught the failure and displayed an error. No database changes or dummy error toggles were used. No throttling was then restored; clicking Retry loaded the two Acoustic products again, and All guitars restored the complete collection.

Chrome's extension injected unrelated console errors. The error screenshot filters Console to ToneVault's caught application error so its message and the UI can be read together. Normal-flow application checks in the in-app browser showed no errors.

These images are unaltered window screenshots. Browser UI and installed extension widgets may be visible.
