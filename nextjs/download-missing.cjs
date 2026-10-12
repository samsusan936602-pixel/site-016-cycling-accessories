const fs = require('fs');
const path = require('path');
const https = require('https');

const RAW = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw-products.json'), 'utf-8'));
const tsContent = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf-8');

// Extract products array
const marker = 'allProducts: Product[] = ';
const mIdx = tsContent.indexOf(marker);
const arrStart = tsContent.indexOf('[', mIdx + marker.length);
// Find the array end 鈥?it's the ] followed by ; at the end of allProducts
const arrEndMatch = tsContent.slice(arrStart).match(/\n\];/);
const arrStr = tsContent.slice(arrStart, arrStart + arrEndMatch.index + 2);
const products = JSON.parse(arrStr);

console.log('Products in TS:', products.length);

// Build a map of handle -> CDN image URLs from raw
const rawMap = {};
for (const p of RAW) {
  if (!rawMap[p.handle]) {
    rawMap[p.handle] = (p.images || []).map(img => img.src).filter(Boolean);
  }
}

// Find missing images and their CDN URLs
const toDownload = [];
let missingCount = 0;
for (const p of products) {
  const safeId = p.id.replace(/[^a-zA-Z0-9]/g, '');
  const cdnUrls = rawMap[p.id] || [];
  for (let i = 0; i < p.images.length; i++) {
    const localPath = path.join(__dirname, 'public', 'products', `chainlinesupply-${safeId}-${i}.jpg`);
    if (!fs.existsSync(localPath)) {
      missingCount++;
      if (cdnUrls[i]) {
        toDownload.push({ localPath, url: cdnUrls[i], filename: `chainlinesupply-${safeId}-${i}.jpg` });
      }
    }
  }
}

console.log('Missing on disk:', missingCount);
console.log('Have CDN URL for download:', toDownload.length);

function download(url, destPath) {
  return new Promise((resolve) => {
    const req = https.get(url, { timeout: 8000, headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        res.resume();
        if (res.headers.location) { download(res.headers.location, destPath).then(resolve); }
        else { resolve(false); }
        return;
      }
      if (res.statusCode !== 200) { res.resume(); resolve(false); return; }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (buf.length < 500) { resolve(false); return; }
        try { fs.writeFileSync(destPath, buf); resolve(true); }
        catch { resolve(false); }
      });
    });
    req.on('timeout', () => { req.destroy(); resolve(false); });
    req.on('error', () => resolve(false));
  });
}

(async () => {
  let ok = 0, fail = 0;
  for (let i = 0; i < toDownload.length; i += 10) {
    const batch = toDownload.slice(i, i + 10);
    const results = await Promise.all(batch.map(item => download(item.url, item.localPath)));
    for (const r of results) { if (r) ok++; else fail++; }
    console.log(`${Math.min(i + 10, toDownload.length)}/${toDownload.length} ok=${ok} fail=${fail}`);
  }
  console.log(`\nDone: ${ok} downloaded, ${fail} failed`);
})();
