const fs = require('fs');
const path = require('path');

// Read products.ts
const tsContent = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf-8');
const marker = 'allProducts: Product[] = ';
const mIdx = tsContent.indexOf(marker);
const arrStart = tsContent.indexOf('[', mIdx + marker.length);
const arrEndMatch = tsContent.slice(arrStart).match(/\n\];/);
const arrStr = tsContent.slice(arrStart, arrStart + arrEndMatch.index + 2);
const products = JSON.parse(arrStr);

// Read raw products for image source verification
const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw-products.json'), 'utf-8'));
const rawMap = {};
for (const p of raw) { if (!rawMap[p.handle]) rawMap[p.handle] = p; }

console.log('=== FULL PRODUCT AUDIT: ' + products.length + ' products ===\n');

// 1. Check EVERY product: image relevance, specs accuracy, data quality
let issues = [];
let warnings = [];

for (const p of products) {
  const rawP = rawMap[p.id];
  const t = p.title.toLowerCase();

  // Check 1: Image-to-product relevance
  // Verify images come from the same Shopify product
  if (rawP) {
    const rawImgCount = (rawP.images || []).length;
    if (p.images.length > rawImgCount) {
      issues.push('IMG_MISMATCH: ' + p.id + ' has ' + p.images.length + ' local imgs but raw has ' + rawImgCount);
    }
    // Check if image filenames contain the product handle
    const safeId = p.id.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    for (const img of p.images) {
      if (!img.includes(safeId)) {
        issues.push('IMG_NAME_MISMATCH: ' + p.id + ' image path does not contain handle: ' + img);
      }
    }
  } else {
    warnings.push('NO_RAW: ' + p.id + ' has no raw product data for verification');
  }

  // Check 2: Product scope - accessories store only, no bikes/apparel/personal items
  if (/\b(complete bike|full bike|frameset|bike frame)\b/i.test(p.title)) {
    issues.push('SCOPE: ' + p.id + ' is a complete bike/frame: ' + p.title);
  }
  if (/\b(jersey|bib shorts|cycling shorts|socks|helmet|gloves|jacket|shoes|cleat covers)\b/i.test(p.title)) {
    issues.push('SCOPE: ' + p.id + ' is apparel: ' + p.title);
  }
  if (/\be.?bike kit|conversion kit|electric bike\b/i.test(p.title)) {
    issues.push('SCOPE: ' + p.id + ' is e-bike hardware: ' + p.title);
  }
  if (/\benergy (gel|bar|chew)s?\b|\bgummies?\b/i.test(p.title)) {
    issues.push('SCOPE: ' + p.id + ' is consumable nutrition: ' + p.title);
  }
  if (/\bbundle\b/i.test(p.title)) {
    issues.push('SCOPE: ' + p.id + ' is bundle: ' + p.title);
  }

  // Check 3: Specs relevance - verify required spec keys exist per category
  const specValues = Object.values(p.specs).join(' ').toLowerCase();
  const catSpec = {
    'mounts-accessories': 'Compatibility',
    'bike-locks': 'Security',
    'bike-bags': 'Type',
    'pumps-tools': 'Type',
    'care-maintenance': 'Form',
    'components-bits': 'Component'
  };
  const needSpec = catSpec[p.categorySlug];
  if (needSpec && (!p.specs[needSpec] || p.specs[needSpec] === '')) {
    warnings.push('SPECS: ' + p.id + ' ' + p.categorySlug + ' missing ' + needSpec + ': ' + p.title);
  }
  // If title mentions a mount brand, specs Compatibility should reflect it
  if (p.categorySlug === 'mounts-accessories' && /quad ?lock|rokform|peak design/i.test(p.title)) {
    if (!/quad ?lock|rokform|peak design/i.test(specValues)) {
      warnings.push('SPECS: ' + p.id + ' title says mount brand but specs dont: ' + p.title);
    }
  }
  // Bike locks should say whether they include a mount
  if (p.categorySlug === 'bike-locks' && !p.specs['Mounting']) {
    warnings.push('SPECS: ' + p.id + ' bike lock missing Mounting spec: ' + p.title);
  }

  // Check 4: Price sanity
  if (p.price > 500) {
    warnings.push('PRICE_HIGH: ' + p.id + ' $' + p.price + ' - ' + p.title.slice(0, 60));
  }
  if (p.price < 3) {
    warnings.push('PRICE_LOW: ' + p.id + ' $' + p.price + ' - ' + p.title.slice(0, 60));
  }

  // Check 5: Description quality
  if (p.description.length < 120) {
    warnings.push('DESC_SHORT: ' + p.id + ' (' + p.description.length + ' chars): ' + p.description.slice(0, 80));
  }
  if (p.description.includes('.tr-pdp') || p.description.includes('max-width:')) {
    issues.push('DESC_CSS: ' + p.id + ' has CSS in description');
  }

  // Check 6: Variant quality
  if (!p.variants || p.variants.length === 0) {
    issues.push('NO_VARIANTS: ' + p.id);
  }
  const availVariant = p.variants.find(v => v.available);
  if (!availVariant) {
    issues.push('ALL_SOLD_OUT: ' + p.id);
  }
  for (const v of p.variants) {
    if (v.title === 'Default Title') {
      issues.push('DEFAULT_TITLE: ' + p.id + ' variant has Default Title');
    }
  }

  // Check 7: Image existence on disk
  for (const img of p.images) {
    const localPath = path.join(__dirname, 'public', img);
    if (!fs.existsSync(localPath)) {
      warnings.push('IMG_MISSING: ' + p.id + ' -> ' + img);
    }
  }

  // Check 8: Material quality
  if (!p.material || p.material === 'Standard') {
    warnings.push('MATERIAL_GENERIC: ' + p.id + ' material is generic: ' + p.material);
  }
}

// 9. Check image cross-product reuse (full check, not just hash)
const allImagePaths = {};
for (const p of products) {
  for (const img of p.images) {
    if (allImagePaths[img]) {
      issues.push('IMG_REUSED: ' + img + ' in ' + p.id + ' AND ' + allImagePaths[img]);
    } else {
      allImagePaths[img] = p.id;
    }
  }
}

// 10. Category distribution
console.log('--- CATEGORY DISTRIBUTION ---');
const cats = {};
products.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });
for (const [k, v] of Object.entries(cats)) {
  const flag = v < 20 ? ' *** BELOW 20 ***' : '';
  console.log('  ' + k + ': ' + v + flag);
}

// 11. Price distribution
console.log('\n--- PRICE DISTRIBUTION ---');
const prices = products.map(p => p.price).sort((a,b) => a - b);
console.log('  Min: $' + prices[0]);
console.log('  P25: $' + prices[Math.floor(prices.length * 0.25)]);
console.log('  Median: $' + prices[Math.floor(prices.length / 2)]);
console.log('  P75: $' + prices[Math.floor(prices.length * 0.75)]);
console.log('  Max: $' + prices[prices.length - 1]);
console.log('  Under $10: ' + prices.filter(p => p < 10).length);
console.log('  $3.99-$6.99: ' + prices.filter(p => p >= 3.99 && p <= 6.99).length);
console.log('  Over $300: ' + prices.filter(p => p > 300).length);

// 12. Source store distribution
console.log('\n--- SOURCE STORES ---');
const stores = {};
for (const p of products) {
  const rawP = rawMap[p.id];
  const s = rawP?._source_store || 'unknown';
  stores[s] = (stores[s] || 0) + 1;
}
for (const [k, v] of Object.entries(stores)) {
  console.log('  ' + k + ': ' + v);
}

// Print issues
console.log('\n--- ISSUES (' + issues.length + ') ---');
if (issues.length === 0) console.log('  None');
issues.forEach(i => console.log('  ' + i));

console.log('\n--- WARNINGS (' + warnings.length + ') ---');
if (warnings.length === 0) console.log('  None');
warnings.forEach(w => console.log('  ' + w));

// 13. Sample 10 products with full detail for manual review
console.log('\n--- SAMPLE 10 PRODUCTS (every 16th) ---');
const sample = products.filter((_, i) => i % 16 === 0).slice(0, 10);
for (const p of sample) {
  console.log('\n  ID: ' + p.id);
  console.log('  Title: ' + p.title);
  console.log('  Price: $' + p.price);
  console.log('  SKU: ' + p.sku);
  console.log('  Material: ' + p.material);
  console.log('  Category: ' + p.categorySlug);
  console.log('  Images: ' + p.images.length + ' (first: ' + p.images[0] + ')');
  console.log('  Specs: ' + JSON.stringify(p.specs));
  console.log('  Variants: ' + p.variants.length + ' (first: ' + p.variants[0]?.title + ' $' + p.variants[0]?.price + ')');
  console.log('  Desc (' + p.description.length + '): ' + p.description.slice(0, 120) + '...');
}

console.log('\n=== AUDIT COMPLETE ===');
