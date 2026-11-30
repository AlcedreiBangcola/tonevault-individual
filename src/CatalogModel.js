// Only this layer knows the REST endpoint, API key or fetch.
async function requestProducts(parameters, signal) {
  let settings;
  try {
    settings = await import('../config.js');
  } catch {
    throw new Error('Could not load config.js. Copy config.example.js to config.js, fill in your project details, then retry.');
  }
  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } = settings;
  if (!SUPABASE_URL || SUPABASE_URL.includes('YOUR-PROJECT') || !SUPABASE_PUBLISHABLE_KEY || SUPABASE_PUBLISHABLE_KEY === 'sb_publishable_...') {
    throw new Error('The catalog is not connected yet. Add your project URL and publishable key to config.js, then retry.');
  }
  const url = new URL(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/products`);
  url.search = new URLSearchParams(parameters).toString();
  const response = await fetch(url, {
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY }, signal,
  });
  if (!response.ok) throw new Error(`Could not load guitars (${response.status}). Please try again.`);
  const rows = await response.json();
  if (!Array.isArray(rows) || rows.some(row => !row ||
    !Number.isSafeInteger(row.id) || !['name', 'category', 'sku'].every(field => typeof row[field] === 'string') ||
    !['description', 'finish', 'image_url'].every(field => row[field] == null || typeof row[field] === 'string') ||
    !['string', 'number'].includes(typeof row.price) || String(row.price).trim() === '' ||
    !Number.isFinite(Number(row.price)) || Number(row.price) < 0 ||
    !Number.isInteger(row.stock) || row.stock < 0
  )) throw new Error('The catalog returned invalid product data. Please try again.');
  return rows;
}

export function listProducts({ search = '', category = '', limit } = {}, signal) {
  const parameters = { select: '*', order: 'id.asc' };
  if (search.trim()) {
    // Case-insensitive substring match. Escape regex symbols so typed text stays literal.
    // imatch also avoids PostgREST's special conversion of every * into % in ilike.
    const literal = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    parameters.name = `imatch.${literal}`;
  }
  if (category) parameters.category = `eq.${category}`;
  if (Number.isInteger(limit) && limit > 0) parameters.limit = String(limit);
  return requestProducts(parameters, signal);
}

export function getProduct(id, signal) {
  if (!/^[1-9]\d*$/.test(String(id)) || !Number.isSafeInteger(Number(id))) return Promise.resolve([]);
  return requestProducts({ select: '*', id: `eq.${id}`, limit: '1' }, signal);
}
