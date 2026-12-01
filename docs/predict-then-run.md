# Predict, then run

## Function

I used `getProduct(id)` from `src/CatalogModel.js`. This function finds a guitar in Supabase using its ID. It returns the matching product in an array, or `[]` if the ID format is invalid.

## Predictions — written before this exercise's run

| Input | Predicted output |
| --- | --- |
| `getProduct('2')` | This should return the Squier Classic Vibe '60s Jazzmaster in an array, with a price of 27950 and stock of 2. |
| `getProduct('7')` | I think this will return the Fender Player II Mustang in an array. Its price should be 48500 and its stock should be 1. |
| `getProduct('1&select=*')` | I expect an empty array, `[]`, since the input has extra characters instead of just a numeric ID. It should not send a request to Supabase. |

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

All three outputs matched what I expected. IDs 2 and 7 returned the correct guitars, including their prices and stock. The last input returned `[]`. The part that matters here is that the code rejects the invalid ID before making a request, so Supabase did not return a 404. This helped me understand that an empty array can also come from the function's own input check.
