const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const OUT = 'D:/site-factory/sites/site-016-cycling-accessories/nextjs/public/og.png';

const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#1B2A41"/>
  <circle cx="150" cy="160" r="18" fill="#C75000" opacity="0.7"/>
  <circle cx="150" cy="160" r="11" fill="#9FB0C9" opacity="0.4"/>
  <rect x="178" y="148" width="42" height="24" rx="6" fill="#C75000" opacity="0.25"/>
  <circle cx="230" cy="160" r="18" fill="#C75000" opacity="0.7"/>
  <circle cx="230" cy="160" r="11" fill="#9FB0C9" opacity="0.4"/>
  <rect x="258" y="148" width="42" height="24" rx="6" fill="#C75000" opacity="0.25"/>
  <circle cx="310" cy="160" r="18" fill="#C75000" opacity="0.7"/>
  <circle cx="310" cy="160" r="11" fill="#9FB0C9" opacity="0.4"/>
  <rect x="338" y="148" width="42" height="24" rx="6" fill="#C75000" opacity="0.25"/>
  <circle cx="390" cy="160" r="18" fill="#C75000" opacity="0.7"/>
  <circle cx="390" cy="160" r="11" fill="#9FB0C9" opacity="0.4"/>
  <text x="120" y="380" font-family="Arial, Helvetica, sans-serif" font-size="96" font-weight="800" fill="#F6F3EC" letter-spacing="2">CHAIN<span fill="#C75000">LINE</span></text>
  <text x="122" y="440" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#9FB0C9">Ride Further. Carry Less Worry.</text>
  <text x="122" y="500" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#C75000">Premium Cycling Accessories</text>
  <path d="M0 560 C 300 500, 600 610, 1200 530 L 1200 630 L 0 630 Z" fill="#263A5A" opacity="0.5"/>
  <path d="M0 600 C 400 550, 800 620, 1200 570 L 1200 630 L 0 630 Z" fill="#C75000" opacity="0.14"/>
</svg>`;

(async () => {
  await sharp(Buffer.from(svg)).png().toFile(OUT);
  const s = fs.statSync(OUT);
  console.log('og.png written:', (s.size / 1024).toFixed(1) + ' KB');
})();