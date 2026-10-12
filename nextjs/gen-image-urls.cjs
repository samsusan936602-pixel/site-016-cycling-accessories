const fs = require('fs');
const path = require('path');

const RAW = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw-products.json'), 'utf-8'));
const tsContent = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf-8');

const marker = 'allProducts: Product[] = ';
const mIdx = tsContent.indexOf(marker);
const arrStart = tsContent.indexOf('[', mIdx + marker.length);
const arrEndMatch = tsContent.slice(arrStart).match(/\n\];/);
const products = JSON.parse(tsContent.slice(arrStart, arrStart + arrEndMatch.index + 2));

const rawMap = {};
for (const p of RAW) {
  if (!rawMap[p.handle]) rawMap[p.handle] = (p.images || []).map(img => img.src).filter(Boolean);
}

const imageUrls = [];
for (const p of products) {
  const cdnUrls = rawMap[p.id] || [];
  for (let i = 0; i < p.images.length; i++) {
    if (cdnUrls[i]) imageUrls.push({ productId: p.id, idx: i, url: cdnUrls[i] });
  }
}

fs.writeFileSync(path.join(__dirname, 'image-urls.json'), JSON.stringify(imageUrls, null, 1));
console.log('image-urls.json: ' + imageUrls.length + ' entries for ' + products.length + ' products');