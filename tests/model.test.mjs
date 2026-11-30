import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Tests exercise the real model; only the external HTTP boundary is replaced.
const source = (await readFile(new URL('../src/CatalogModel.js', import.meta.url), 'utf8'))
  .replace(/import\(['"]\.\.\/config\.js['"]\)/g, 'Promise.resolve({SUPABASE_URL:"https://unit-test.supabase.co",SUPABASE_PUBLISHABLE_KEY:"sb_publishable_test"})');
const model = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));

test('search and category travel as backend parameters and wildcards stay literal', async () => {
  const original = globalThis.fetch;
  let requested;
  globalThis.fetch = async (url, options) => {
    requested = new URL(url);
    assert.equal(options.headers.apikey, 'sb_publishable_test');
    return {ok:true,json:async()=>[]};
  };
  try {
    await model.listProducts({search:'a*b%_&x',category:'Semi-hollow'});
    assert.equal(requested.searchParams.get('name'), 'imatch.a\\*b%_&x');
    assert.equal(requested.searchParams.get('category'), 'eq.Semi-hollow');
    assert.equal(requested.pathname, '/rest/v1/products');
  } finally { globalThis.fetch = original; }
});
test('invalid detail IDs never issue an unfiltered request', async () => {
  for (const id of ['', 'abc', '1&select=*', '0', '-1', '1.2']) {
    assert.deepEqual(await model.getProduct(id), []);
  }
});
test('detail fetch requests the selected ID and returns its row', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async url => {
    assert.equal(new URL(url).searchParams.get('id'), 'eq.8');
    return {ok:true,json:async()=>[{id:8,name:'Guitar',category:'Electric',sku:'TEST-8',price:12000,stock:1}]};
  };
  try { assert.equal((await model.getProduct('8'))[0].name, 'Guitar'); }
  finally { globalThis.fetch = original; }
});
test('HTTP failures are rejected instead of treated as an empty result', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async()=>({ok:false,status:401});
  try { await assert.rejects(model.listProducts(), /401/); }
  finally { globalThis.fetch = original; }
});
test('malformed responses are rejected instead of rendering broken cards', async () => {
  const original = globalThis.fetch;
  try {
    const valid = {id:1,name:'Guitar',category:'Electric',sku:'TEST-1',price:12000,stock:1};
    for (const result of [{message:'oops'}, [null], [{...valid,price:'nope'}], [{...valid,price:null}], [{...valid,category:{}}], [{...valid,description:{}}]]) {
      globalThis.fetch = async()=>({ok:true,json:async()=>result});
      await assert.rejects(model.listProducts(), /invalid product data/i);
    }
  } finally { globalThis.fetch = original; }
});
test('missing config rejects with recovery guidance, so React can render Error and Retry', async () => {
  const raw = await readFile(new URL('../src/CatalogModel.js', import.meta.url), 'utf8');
  // An unavailable module dependency models a fresh clone without ignored config.js.
  const unavailable = raw
    .replace(/import\s*\{[^}]+\}\s*from\s*['"]\.\.\/config\.js['"];?/, 'throw new Error("Cannot find module config.js");')
    .replace(/import\(['"]\.\.\/config\.js['"]\)/g, 'Promise.reject(new Error("Cannot find module config.js"))');
  // Import itself must succeed; configuration failure belongs in the request state.
  const fresh = await import('data:text/javascript;base64,' + Buffer.from(unavailable).toString('base64'));
  await assert.rejects(fresh.listProducts(), /config.js.*retry/i);
});
