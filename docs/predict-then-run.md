# Predict, then run

AI-assisted exercise, recorded November 30, 2026. Predictions below were written before running these three cases for this exercise. Earlier automated checks covered other inputs to this function; this is disclosed rather than claiming the function had never been tested.

## Function

`getProduct(id)` in `src/CatalogModel.js` requests a product from Supabase by ID. It returns an array. Invalid ID formats return an empty array without making a request.

## Predictions — written before this exercise's run

| Input | Predicted output |
| --- | --- |
| `getProduct('2')` | One row: Squier Classic Vibe '60s Jazzmaster, price 27950, stock 2. |
| `getProduct('7')` | One row: Fender Player II Mustang, price 48500, stock 1. |
| `getProduct('1&select=*')` | An empty array, because the ID contains characters other than positive-integer digits. No REST request should be made. |

## Actual output

```json
{
  "input": "2",
  "output": [
    {
      "id": 2,
      "sku": "TV-I-002",
      "name": "Squier Classic Vibe '60s Jazzmaster",
      "category": "Electric",
      "price": 27950,
      "stock": 2,
      "image_url": "assets/jazzmaster.svg",
      "description": "An offset guitar for players drawn to spacious chords and alternative sounds. Classic styling with an approachable feel.",
      "finish": "Olympic White",
      "created_at": "2026-11-30T04:50:54.211849+00:00"
    }
  ]
}
{
  "input": "7",
  "output": [
    {
      "id": 7,
      "sku": "TV-I-007",
      "name": "Fender Player II Mustang",
      "category": "Electric",
      "price": 48500,
      "stock": 1,
      "image_url": "assets/mustang.svg",
      "description": "A short-scale offset electric with a compact body and plenty of personality. For players who like a lighter feel and a distinctive look.",
      "finish": "Coral Red",
      "created_at": "2026-11-30T04:50:54.211849+00:00"
    }
  ]
}
{
  "input": "1&select=*",
  "output": []
}
```

## Comparison

All three predictions matched the observed results. The valid IDs returned arrays containing the expected guitar, price and stock. The malformed ID returned an empty array because the function rejects it before building a request. There were no mismatches to explain. This is client-side ID validation, not an HTTP 404 response from Supabase.
