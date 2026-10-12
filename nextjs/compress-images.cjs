const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const DIR = path.join(__dirname, 'public', 'products');
const MAX_WIDTH = 1600;
const JPEG_QUALITY = 82;
const MIN_SIZE = parseInt(process.env.MIN_SIZE || '0', 10);

async function main() {
  const files = fs.readdirSync(DIR).filter(f => /\.(jpg|jpeg)$/i.test(f));
  let ok = 0, skipped = 0, failed = 0, saved = 0;
  for (const f of files) {
    const full = path.join(DIR, f);
    try {
      if (MIN_SIZE && fs.statSync(full).size < MIN_SIZE) { skipped++; continue; }
      const md = await sharp(full).metadata();
      if (md.format === 'gif' || md.format === 'svg') { skipped++; continue; }
      const before = fs.statSync(full).size;
      let chain = sharp(full, { failOn: 'none' }).rotate();
      if (md.format === 'png' && md.hasAlpha) chain = chain.flatten({ background: '#ffffff' });
      if (md.width > MAX_WIDTH) chain = chain.resize(MAX_WIDTH);
      const out = await chain.jpeg({ quality: JPEG_QUALITY, mozjpeg: true, progressive: true }).toBuffer();
      const after = out.length;
      if (after >= before) { skipped++; continue; }
      try {
        fs.writeFileSync(full, out);
      } catch (e) {
        // env quirk: some files refuse direct overwrite; write tmp + rename
        const tmp = full + '.tmp';
        fs.writeFileSync(tmp, out);
        fs.renameSync(tmp, full);
      }
      saved += before - after;
      ok++;
      if (after > 3 * 1024 * 1024) console.log('STILL_BIG: ' + f + ' ' + Math.round(after / 1024) + 'KB');
    } catch (e) {
      failed++;
      console.log('FAIL: ' + f + ' ' + e.message);
    }
  }
  console.log('compressed: ' + ok + ' skipped: ' + skipped + ' failed: ' + failed + ' saved: ' + Math.round(saved / 1048576) + 'MB');
}

main();
