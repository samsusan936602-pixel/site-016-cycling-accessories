const https = require('https');
const fs = require('fs');
const path = require('path');

const SOURCES = [
  { domain: 'quadlockcase.com', name: 'Quad Lock' },
  { domain: 'rokform.com', name: 'Rokform' },
  { domain: 'peakdesign.com', name: 'Peak Design' },
  { domain: 'litelok.com', name: 'LiteLok' },
  { domain: 'seatylock.com', name: 'Seatylock' },
  { domain: 'restrap.com', name: 'Restrap' },
  { domain: 'silca.cc', name: 'Silca' },
  { domain: 'cycplus.com', name: 'Cycplus' },
  { domain: 'crankbrothers.com', name: 'Crankbrothers' },
  { domain: 'wolftoothcomponents.com', name: 'Wolf Tooth' },
  { domain: 'muc-off.com', name: 'Muc-Off' },
  { domain: 'invisiframe.co.uk', name: 'Invisiframe' },
  { domain: 'gripgrab.com', name: 'GripGrab' },
];

const OUTPUT_FILE = path.join(__dirname, 'raw-products.json');
const TIMEOUT_MS = 12000;

function fetchPage(domain, page) {
  return new Promise((resolve, reject) => {
    const url = `https://${domain}/products.json?limit=250&page=${page}`;
    const req = https.get(url, { timeout: TIMEOUT_MS, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        try {
          const j = JSON.parse(d);
          resolve(j.products || []);
        } catch (e) {
          reject(new Error(`JSON parse error: ${e.message.slice(0,80)}`));
        }
      });
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    req.on('error', (e) => reject(e));
  });
}

async function fetchStore(src) {
  const all = [];
  for (let page = 1; page <= 3; page++) {
    try {
      const products = await fetchPage(src.domain, page);
      if (products.length === 0) break;
      for (const p of products) {
        p._source_store = src.domain;
        p._source_name = src.name;
      }
      all.push(...products);
      console.log(`  ${src.name} p${page}: +${products.length} (store total: ${all.length})`);
      if (products.length < 250) break;
      await new Promise(r => setTimeout(r, 300));
    } catch (e) {
      console.log(`  ${src.name} p${page}: ${e.message}`);
      break;
    }
  }
  return all;
}

(async () => {
  let existing = [];
  if (fs.existsSync(OUTPUT_FILE)) {
    existing = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf-8'));
    console.log(`Resuming with ${existing.length} existing products`);
  }

  const existingStores = new Set(existing.map(p => p._source_store));
  const allProducts = [...existing];

  for (const src of SOURCES) {
    if (existingStores.has(src.domain)) {
      console.log(`Skip ${src.name} (already fetched)`);
      continue;
    }
    console.log(`Fetching ${src.name}...`);
    try {
      const products = await fetchStore(src);
      allProducts.push(...products);
      console.log(`  ${src.name}: ${products.length} products total`);
    } catch (e) {
      console.log(`  ${src.name} FAILED: ${e.message}`);
    }
    // Save after each store
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allProducts, null, 2));
    console.log(`  Saved ${allProducts.length} total products`);
  }

  console.log(`\n=== Total: ${allProducts.length} raw products ===`);
  const byStore = {};
  for (const p of allProducts) {
    const s = p._source_store || 'unknown';
    byStore[s] = (byStore[s] || 0) + 1;
  }
  for (const [store, count] of Object.entries(byStore)) {
    console.log(`  ${store}: ${count}`);
  }
})();
