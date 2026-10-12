const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3216;

// Read product IDs from products.ts (only top-level product "id" fields, not variant ids)
const tsContent = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf-8');
// Match "id": "..." that appears right after { (product-level, not variant-level)
const productIds = [];
const lines = tsContent.split('\n');
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^\s{4}"id":\s*"([^"]+)"/);
  if (m) productIds.push(m[1]);
}
console.log('Found product IDs:', productIds.length);

const routes = [
  '/', '/shop', '/shop?cat=mounts-accessories', '/shop?cat=bike-locks',
  '/shop?cat=bike-bags', '/shop?cat=pumps-tools', '/shop?cat=care-maintenance',
  '/shop?cat=components-bits', '/cart', '/checkout', '/search?q=mount',
  '/login', '/register', '/account', '/about', '/contact', '/faq',
  '/terms', '/privacy', '/shipping', '/returns', '/refund', '/warranty',
  '/accessibility', '/cookie-policy', '/prop65',
  '/api/products', '/api/categories', '/api/search?q=mount',
  '/sitemap.xml', '/robots.txt',
  // Test 5 real product pages
  ...productIds.slice(0, 5).map(id => `/product/${id}`),
];

function checkRoute(p) {
  return new Promise((resolve) => {
    const req = http.get({ hostname: '127.0.0.1', port: PORT, path: p, timeout: 15000 }, (res) => {
      res.resume();
      resolve({ path: p, status: res.statusCode });
    });
    req.on('timeout', () => { req.destroy(); resolve({ path: p, status: 'TIMEOUT' }); });
    req.on('error', (e) => resolve({ path: p, status: 'ERR:' + e.message.slice(0, 30) }));
  });
}

(async () => {
  let ok = 0, fail = 0;
  for (const route of routes) {
    const r = await checkRoute(route);
    const tag = r.status === 200 ? 'OK' : r.status;
    console.log(`[${tag}] ${route}`);
    if (r.status === 200) ok++; else fail++;
  }
  console.log(`\n=== ${ok}/${routes.length} OK, ${fail} failed ===`);
  process.exitCode = fail ? 1 : 0;
})();
