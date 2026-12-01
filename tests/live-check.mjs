// Explicit hosted check; not part of the offline unit-test command.
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { listProducts, getProduct } from '../src/CatalogModel.js';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '../config.js';
const results=[];
const check=async(name,run)=>{const detail=await run();results.push({check:name,passed:true,detail});console.log('PASS',name);};
await check('Live catalog contains eight new listings',async()=>{
 const rows=await listProducts();assert.equal(rows.length,8);assert.equal(rows[0].name,'Yamaha Pacifica 112V');return {count:rows.length,names:rows.map(p=>p.name)};
});
await check('Live category filter reaches Supabase',async()=>{
 const rows=await listProducts({category:'Acoustic'});assert.deepEqual(rows.map(p=>p.name),['Yamaha FS800','Taylor GS Mini Mahogany']);return rows.map(p=>p.name);
});
await check('Live name search is case-insensitive',async()=>{
 const rows=await listProducts({search:'yamaha'});assert.equal(rows.length,2);return rows.map(p=>p.name);
});
await check('Live zero-match search returns an empty array',async()=>{
 const rows=await listProducts({search:'no-such-guitar-123'});assert.deepEqual(rows,[]);return rows;
});
await check('Search symbols do not broaden the query',async()=>{
 for(const search of ['*','%','_','[','a|Yamaha'])assert.deepEqual(await listProducts({search}),[]);return 'All five literal searches returned zero rows';
});
await check('Live detail reads the selected sold-out product',async()=>{
 const rows=await getProduct(3);assert.equal(rows.length,1);assert.equal(rows[0].name,'Epiphone Casino');assert.equal(rows[0].stock,0);return {name:rows[0].name,stock:rows[0].stock};
});
await check('Unknown live detail ID returns empty',async()=>{
 const rows=await getProduct(999999);assert.deepEqual(rows,[]);return rows;
});
await check('Anonymous clients cannot list private order tables',async()=>{
 const statuses={};for(const table of ['orders','order_items']){
  const response=await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*`,{headers:{apikey:SUPABASE_PUBLISHABLE_KEY}});
  assert.ok([401,403].includes(response.status),`${table}: expected denial, got ${response.status}`);statuses[table]=response.status;
 }return statuses;
});
await writeFile(new URL('../docs/live-checks.json',import.meta.url),JSON.stringify({date:new Date().toISOString().slice(0,10),project:'tonevault-individual',projectRef:'matzxijaelivfovxhkjt',results},null,2)+'\n');
