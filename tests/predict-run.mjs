import { getProduct } from '../src/CatalogModel.js';
const inputs=['2','7','1&select=*'];
for (const input of inputs) {
 const output=await getProduct(input);
 console.log(JSON.stringify({input,output},null,2));
}
