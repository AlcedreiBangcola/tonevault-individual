# Predict, then run — student worksheet

The assignment asks YOU to pick a function, record three predictions before running it, run the inputs, paste the real outputs and explain mismatches. Do not submit this unfinished worksheet. The stock-label helper has already been exercised in automated tests, so use a fresh function/input set rather than claiming those tests were your predictions.

Suggested function: `listProducts` from `src/CatalogModel.js`, after connecting your own Supabase database.

## 1. Before running

| Input | Your predicted output |
| --- | --- |
| `{ search: 'Yamaha' }` | [Write prediction first] |
| `{ category: 'Acoustic' }` | [Write prediction first] |
| `{ search: 'no-such-guitar-123' }` | [Write prediction first] |

## 2. Run after writing predictions

On the running app, open DevTools Console:

```js
const model = await import('./src/CatalogModel.js');
console.log(JSON.stringify(await model.listProducts({ search: 'Yamaha' }), null, 2));
console.log(JSON.stringify(await model.listProducts({ category: 'Acoustic' }), null, 2));
console.log(JSON.stringify(await model.listProducts({ search: 'no-such-guitar-123' }), null, 2));
```

Paste your actual outputs here:

[Pending]

## 3. Explain

[Compare all three predictions to the outputs. Explain each mismatch.]
