const fs = require('fs');
const path = require('path');

const pages = [
  ['Terms', 'app/terms/page.tsx'],
  ['Privacy', 'app/privacy/page.tsx'],
  ['Shipping', 'app/shipping/page.tsx'],
  ['Returns', 'app/returns/page.tsx'],
  ['Refund', 'app/refund/page.tsx'],
  ['Warranty', 'app/warranty/page.tsx'],
  ['Cookie', 'app/cookie-policy/page.tsx'],
  ['Prop65', 'app/prop65/page.tsx'],
  ['Accessibility', 'app/accessibility/page.tsx'],
];

const checks = {
  'JAMS': (c) => c.includes('JAMS'),
  'FAA': (c) => c.includes('FAA') || c.includes('Federal Arbitration'),
  'ClassWaiver': (c) => c.includes('class action'),
  'CCPA': (c) => c.includes('CCPA'),
  'CPRA': (c) => c.includes('CPRA'),
  'COPPA': (c) => c.includes('COPPA'),
  'CAN-SPAM': (c) => c.includes('CAN-SPAM'),
  'DoNotSell': (c) => c.includes('Do Not Sell'),
  'POBox': (c) => c.includes('PO Box'),
  'APO/FPO': (c) => c.includes('APO') || c.includes('FPO'),
  'HI/AK': (c) => c.includes('Hawaii') || c.includes('Alaska'),
  '7day': (c) => c.includes('7-day') || c.includes('7 day') || c.includes('seven day'),
  'Addr': (c) => c.includes('500 Madison'),
  'PCI': (c) => c.includes('PCI'),
  'Breach72h': (c) => c.includes('72') && c.includes('breach'),
  'Restock': (c) => c.includes('restock'),
  'Exch': (c) => c.includes('exchange'),
  'NonReturn': (c) => c.includes('non-returnable') || c.includes('nonreturnable'),
  'Label': (c) => c.includes('return label') || c.includes('shipping label'),
  'WCAG': (c) => c.includes('WCAG'),
  'OEHHA': (c) => c.includes('OEHHA'),
};

for (const [name, file] of pages) {
  const fp = path.join(__dirname, file);
  const c = fs.readFileSync(fp, 'utf-8');
  const sectionMatches = c.match(/^\s+\d+\.\s/gm) || [];
  const sections = sectionMatches.length;
  
  const results = {};
  for (const [check, fn] of Object.entries(checks)) {
    results[check] = fn(c) ? 'Y' : '-';
  }
  
  console.log(name + ': ' + sections + ' sections | ' + Object.entries(results).map(([k,v]) => k + ':' + v).join(' '));
}
