# Predict, then run

## Function

The function I used is `getProduct(id)` from `src/CatalogModel.js`. It looks up a guitar in Supabase using its ID and returns the result in an array. If the ID has an invalid format, it returns `[]` without sending a request.

## Predictions — written before this exercise's run

| Input | Predicted output |
| --- | --- |
| `getProduct('2')` | I expect an array with the Squier Classic Vibe '60s Jazzmaster. Its price should be 27950, with 2 units in stock. |
| `getProduct('7')` | I expect an array with the Fender Player II Mustang. Its price should be 48500, with 1 unit in stock. |
| `getProduct('1&select=*')` | I expect `[]` because this is not a valid numeric ID. The function should stop before sending a request to Supabase. |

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

All three results matched the predictions. IDs 2 and 7 returned the guitars I expected, with the same prices and stock values. The last input returned `[]` because the function checks the ID before sending a request. So the empty result came from the validation in the code, rather than a 404 response from Supabase. There were no differences between the predictions and the actual results.
