import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const source = (await readFile(new URL('../src/CatalogViewModel.js', import.meta.url), 'utf8'))
  .replace(/import\s*\{[^}]+\}\s*from\s*['"]\.\/CatalogModel\.js['"];?/, 'const listProducts=()=>{}; const getProduct=()=>{};');
const vm = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
// Catch incorrect boundaries (zero, one, low-stock cutoff) in the actual computed field.
test('stock label distinguishes sold out, limited stock and available', () => {
  for (const [stock,label] of [[0,'Sold out'],[1,'Only 1 left'],[2,'Only 2 left'],[3,'Only 3 left'],[4,'In stock'],[6,'In stock']]) {
    const original = {id:1,name:'Guitar',stock};
    const result = vm.presentProduct(original);
    assert.equal(result.stockLabel,label);
    assert.equal(original.stockLabel,undefined);
  }
});
