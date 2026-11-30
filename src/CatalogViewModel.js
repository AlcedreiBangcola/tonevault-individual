import { listProducts, getProduct } from './CatalogModel.js';

// The one computed product field: this presentation rule isn't stored in SQL.
export function presentProduct(product) {
  return { ...product, stockLabel: product.stock === 0 ? 'Sold out'
    : product.stock <= 3 ? `Only ${product.stock} left` : 'In stock' };
}

function useProducts({ search = '', category = '', limit, id } = {}) {
  const { useState, useEffect } = React;
  const [result, setResult] = useState({ state: 'loading', products: [], message: '' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let current = true;
    setResult({ state: 'loading', products: [], message: '' });
    // Debounce typing; abort and ignore stale requests when filters change.
    const timer = setTimeout(async () => {
      try {
        const rows = id !== undefined
          ? await getProduct(id, controller.signal)
          : await listProducts({ search, category, limit }, controller.signal);
        if (current) setResult({ state: rows.length ? 'ready' : 'empty', products: rows.map(presentProduct), message: '' });
      } catch (error) {
        if (!current || error.name === 'AbortError') return;
        console.error('ToneVault catalog request failed:', error);
        setResult({ state: 'error', products: [], message: error instanceof TypeError
          ? 'We could not reach the catalog. Check your connection and try again.' : error.message });
      }
    }, search ? 250 : 0);
    return () => { current = false; clearTimeout(timer); controller.abort(); };
  }, [search, category, limit, id, attempt]);
  return { ...result, retry: () => setAttempt(value => value + 1) };
}

export function useCatalog({ featured = false } = {}) {
  const { useState } = React;
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const result = useProducts({ search, category, limit: featured ? 3 : undefined });
  return { ...result, search, setSearch, category, setCategory,
    clearFilters: () => { setSearch(''); setCategory(''); } };
}

export function useProduct(id) { return useProducts({ id }); }
