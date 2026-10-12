const fs = require('fs');
const path = require('path');

const RAW_FILE = path.join(__dirname, 'raw-products.json');
const OUTPUT_FILE = path.join(__dirname, 'lib', 'data', 'products.ts');
const PREFIX = 'chainlinesupply';

const CATEGORIES = [
  { slug: 'mounts-accessories', name: 'Mounts & Device Holders', keywords: ['phone mount','phone holder','handlebar mount','bar mount','stem mount','quad lock','quadlock','rokform','computer mount','garmin mount','wahoo mount','out front','outfront','stem cap mount','mirror mount','fork mount','mount kit','mount adapter','wireless charger mount','mount head','bike mount','bicycle mount','camera mount','action camera','gopro','mount case','vibration damper','damper mount','mag mount','magnetic mount','motorcycle mount'], exclude: ['lock','bag','pump','saddle','pedal','wheel','tyre','tire','helmet','shoe','glove'] },
  { slug: 'bike-locks', name: 'Locks & Security', keywords: ['u-lock','ulock','d-lock','dlock','folding lock','fold lock','seat lock','wheel lock','chain lock','cable lock','lock mount','lock bracket','key lock','combination lock','combo lock','security skewer','security bolt','anti-theft','theft','padlock','lock holder','lock holster','locking skewer','tamper','lock core','lock shackle','lock cover','lock cable','shackle','flexi','wear-it','key tag','spare key','ablay','lock and leave','lock it'], exclude: ['phone','bag','pump','mount','saddle bag','seat pack'] },
  { slug: 'bike-bags', name: 'Bags & Storage', keywords: ['saddle bag','seat bag','seatpack','seat pack','handlebar bag','bar bag','frame bag','top tube bag','stem bag','tool roll','pannier','handlebar roll','stem roll','pouch','bikepacking bag','bikepacking','luggage','sling','hip pack','waist pack','carry','bag strap','bag adapter','roll top','bar roll','frame pack','handlebar pack','saddle pack','storage bag'], exclude: ['lock','pump','phone case','lens','camera case','helmet','shoe','glove'] },
  { slug: 'pumps-tools', name: 'Pumps & Repair Tools', keywords: ['floor pump','mini pump','frame pump','co2','inflator','cartridge','repair kit','patch kit','tire lever','tyre lever','multi-tool','multitool','torque wrench','tool kit','chain tool','chain breaker','spoke wrench','tubeless plug','sealant','track pump','hand pump','air pump','electric pump','smart pump','pressure gauge','valve adapter','hex tool','allen key','socket tool','pump head','pump gauge','puncture kit','repair tool','tire repair','tyre repair','pro pump','pump mount','chain wear'], exclude: ['bag','lock','saddle','helmet','glove'] },
  { slug: 'care-maintenance', name: 'Care & Protection', keywords: ['cleaner','degreaser','lube','lubricant','chain lube','chain wax','ceramic coating','wax','polish','protectant','rust','anti-corrosion','corrosion','frame protection','protection film','ppf','guard tape','protective tape','wash','shampoo','spray','foam','detailing','microfiber','grease','assembly paste','anti-seize','disc brake cleaner','drivetrain cleaner','wet lube','dry lube','all condition','conditioner','sealant','film kit','protective film','bike care','bike wash','frame guard','derailleur guard','downtube protector','top tube protector'], exclude: ['glove','jersey','sock','apparel','clothing','shoe','vest','jacket','helmet'] },
  { slug: 'components-bits', name: 'Components & Spares', keywords: ['chainring','chain ring','direct mount','cassette','quick link','master link','grip','bar tape','bartape','handlebar grip','lock-on grip','pedal','clipless','cleat','valve','tubeless valve','valve core','valve cap','presta','schrader','bolt kit','bolt','screw','spacer','washer','headset spacer','hub','bearing','seal','o-ring','derailleur','mech hanger','hanger','b-screw','pulley','jockey wheel','bottle cage','cage','bottle holder','bell','bar end','end plug','fender','mudguard','kickstand','seatpost clamp','seat clamp','pump head','valve extender','grip set','lever','brake lever','brake pads','chain','sprocket','bottom bracket','bb tool'], exclude: ['lock','bag','pump','helmet','shoe','glove','wheel set','wheelset'] },
];

const LOCK_BRAND_STORES = ['litelok.com', 'seatylock.com'];

const BLACKLIST = [
  // Complete bikes / framesets
  /\bcomplete\s+bike\b/i, /\bfull\s+bike\b/i, /\bframeset\b/i, /\bcarbon\s*frameset/i,
  /\b(road|mountain|gravel|commuter|cargo|urban|city|kids?|bmx|folding)\s+bike\b(?!.*mount|.*lock|.*bag|.*rack|.*bell|.*light)/i,
  // Wheels
  /\bwheelset\b/i, /\bwheel\s*(set|pair|only)\b(?!.*lock)/i, /\bcarbon\s*wheels\b/i, /\bwheel\s*build\b/i,
  // Suspension / forks
  /\bsuspension\s*fork\b/i, /\bfork\s*(only|solo)\b/i, /\bfork\s*upgrade\b/i,
  // Helmets / footwear / apparel
  /\bhelmet/i, /\bshoe\b/i, /\b(bike|cycling|riding)\s*(jersey|shorts|socks|vest|jacket|jackets|suit|bib|pants|tights|hat|cap)\b/i,
  /\bgloves?\b/i, /\bovershoes?\b/i, /\bshoe\s*covers?\b/i, /\bmitts?\b/i, /\b(goggles|sunglasses|glasses)\b/i,
  /\barm\s*warmers?\b/i, /\bleg\s*warmers?\b/i, /\bbase\s*layers?\b/i,
  // E-bikes / motors / batteries
  /\be-?bikes?\b/i, /\belectric\s*bikes?\b/i, /\bmid\s*drive\b/i, /\bhub\s*motors?\b/i, /\belectric\s*motors?\b/i,
  /\bbattery\s*(pack|kit|charger)\b/i, /\bconversion\s*kits?\b(?!.*lock)/i,
  // Drivetrains / groupsets / computers / lights / software
  /\bgroupsets?\b/i, /\bdrivetrains?\b(?!.*cleaner|.*tool)/i,
  /\b(cycling|bike|bicycle|gps)\s*computers?\b(?!.*mount)/i, /\bhead\s*units?\b/i, /\bradars?\b(?!.*mount)/i,
  /\blights?\b/i, /\b(led|rechargeable)\s*(headlight|taillight)\b/i,
  /\bsoftware\b/i, /\bgift\s*cards?\b/i, /\bsubscriptions?\b/i,
  // Camera bodies / lenses / tripods (Peak Design pollution)
  /\blens\s*caps?\b/i, /\bcamera\s*(bodies?|lenses?|bags?)\b/i, /\btripods?\b/i, /\b(nd|uv|cpl)\s*filters?\b/i,
  /\bcamera\s*straps?\b/i, /\bmini\s*tripod\b/i, /\blens\s*straps?\b/i,
  // Tents / outdoor camping (Peak Design/Restrap pollution)
  /\btents?\b/i, /\bsleeping\s*bags?\b/i, /\bkayaks?\b/i, /\bclimbing\s*(packs?|harnesses?)\b/i,
  /\bt-?shirts?\b/i, /\bskins?\b/i, /\bgift\s*wraps?\b/i,
  /\bbundles?\b/i,
  // Trains / rollers / misc out-of-scope
  /\btrainers?\b/i, /\brollers?\b/i, /\b(motion|training)\s*(stands?|rigs?)\b/i,
  /\bseats?\b(?!.*lock|.*post|.*clamp|.*pack|.*bag)/i,
  /\bseats?\s*(only|solo|alone)\b/i,
  /\bhandlebars?\b(?!.*mount|.*bag|.*grip|.*tape|.*end|.*bell|.*bar)/i,
];

const INTL_FILTER = /\b(UK|EU|DE|Nordic|FR|ISO|ANSI)\b/i;
const CAP_PER_CATEGORY = 30;

function stripHtml(s) { if (!s) return ''; return s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim(); }
function isAvailable(p) { if (!p.variants || p.variants.length === 0) return false; return p.variants.some(v => v.available !== false); }
function getImages(p) { if (!p.images || p.images.length === 0) return []; return p.images.map(img => img.src).filter(Boolean); }
function getPrice(p) { if (p.variants && p.variants.length > 0) { const v = p.variants.find(v => v.available !== false) || p.variants[0]; const price = parseFloat(v.price); if (price > 0) return price; } return 0; }

function inferMaterial(title) {
  const t = title.toLowerCase();
  if (/lube|lubricant|oil|cleaner|degreaser|wash|shampoo|spray|foam|sealant|paste|grease|wax|polish|conditioner/.test(t)) return 'Liquid Formula';
  if (/carbon|carbon fiber/.test(t)) return 'Carbon Fiber';
  if (/aluminium|aluminum|alloy|6061|7075|cnc|machined/.test(t)) return 'Aluminum';
  if (/titanium|^ti\b/.test(t)) return 'Titanium';
  if (/steel|chromoly|cr-mo|cromoly/.test(t)) return 'Steel';
  if (/kevlar|aramid/.test(t)) return 'Kevlar';
  if (/neoprene/.test(t)) return 'Neoprene';
  if (/nylon|polycarbonate|abs|plastic|composite/.test(t)) return 'Nylon';
  if (/rubber|silicone/.test(t)) return 'Rubber';
  if (/cordura|polyester|cotton|canvas|fabric|ripstop/.test(t)) return 'Fabric';
  if (/leather/.test(t)) return 'Leather';
  if (/wood/.test(t)) return 'Wood';
  if (/ceramic/.test(t)) return 'Ceramic';
  if (/glass/.test(t)) return 'Fiberglass';
  return 'Aluminum Alloy';
}

function inferSpecs(title, cat) {
  const t = title.toLowerCase(); const specs = {};
  if (cat === 'mounts-accessories') {
    specs['Compatibility'] = /quad lock|quadlock/.test(t) ? 'Quad Lock' : /rokform/.test(t) ? 'Rokform' : /peak design/.test(t) ? 'Peak Design' : /garmin|wahoo|bryton/.test(t) ? 'Garmin/Wahoo' : 'Universal';
    specs['Mount Style'] = /stem/.test(t) ? 'Stem Cap' : /mirror/.test(t) ? 'Mirror Mount' : /fork/.test(t) ? 'Fork Mount' : /handlebar|bar mount|out front|outfront/.test(t) ? 'Handlebar' : 'Universal Bar';
    specs['Fixation'] = /adhesive|tape|stick/.test(t) ? 'Adhesive' : /magnetic/.test(t) ? 'Magnetic' : /clamp/.test(t) ? 'Clamp-On' : 'Bolt-On';
  }
  else if (cat === 'bike-locks') {
    specs['Security'] = /folding|fold/.test(t) ? 'Folding' : /chain/.test(t) ? 'Chain Lock' : /cable/.test(t) ? 'Cable Lock' : /seat/.test(t) ? 'Seat Lock' : /u-?lock|d-?lock/.test(t) ? 'U-Lock' : 'U-Lock';
    specs['Locking'] = /combo|combination|number/.test(t) ? 'Combo' : /key/.test(t) ? 'Keyed' : 'Keyed';
    specs['Mounting'] = /mount|bracket|holster|holder/.test(t) ? 'With Mount' : 'Carry';
  }
  else if (cat === 'bike-bags') {
    specs['Type'] = /tool roll|tool wrap/.test(t) ? 'Tool Roll' : /handlebar|bar bag|bar roll|stem roll/.test(t) ? 'Handlebar Bag' : /frame/.test(t) ? 'Frame Bag' : /top tube/.test(t) ? 'Top Tube Bag' : /pannier/.test(t) ? 'Pannier' : /backpack/.test(t) ? 'Backpack' : /hip|waist|sling/.test(t) ? 'Waist Pack' : /saddle|seat pack|seatpack/.test(t) ? 'Saddle Bag' : 'Bike Bag';
    specs['Mounting'] = /quick release|qr/.test(t) ? 'Quick Release' : /velcro|hook/.test(t) ? 'Velcro Straps' : /zipper/.test(t) ? 'Zipper' : 'Strap-On';
    specs['Waterproof'] = /waterproof|w.?resistant/.test(t) ? 'Yes' : 'Weather-Resistant';
  }
  else if (cat === 'pumps-tools') {
    specs['Type'] = /torque/.test(t) ? 'Torque Wrench' : /multi.?tool/.test(t) ? 'Multi-Tool' : /electric|smart|digital/.test(t) ? 'Electric Pump' : /co2|inflator/.test(t) ? 'CO2 Inflator' : /repair|patch|plug|puncture/.test(t) ? 'Repair Kit' : /mini|hand pump/.test(t) ? 'Mini Pump' : /floor|track|stand/.test(t) ? 'Floor Pump' : 'Bike Tool';
    specs['Head'] = /presta|schrader/.test(t) ? 'Presta/Schrader' : 'Dual-Head';
    specs['Gauge'] = /gauge|digital/.test(t) ? 'Built-In Gauge' : 'None';
  }
  else if (cat === 'care-maintenance') {
    specs['Form'] = /film|ppf|protect(ion)? ?film|guard/.test(t) ? 'Protection Film' : /paste|grease/.test(t) ? 'Paste' : /wax/.test(t) ? 'Wax' : /sealant/.test(t) ? 'Sealant' : /lube|lubricant|oil/.test(t) ? 'Lube' : /cleaner|degreaser|wash|shampoo|spray|foam/.test(t) ? 'Cleaner' : 'Care Product';
    specs['Application'] = /film|ppf|guard/.test(t) ? 'DIY Install' : /drivetrain|chain/.test(t) ? 'Drivetrain' : 'Frame & Components';
    specs['Volume'] = /refill|bulk|\d+l\b/.test(t) ? 'Bulk' : 'Standard';
  }
  else if (cat === 'components-bits') {
    specs['Component'] = /chainring|chain ring/.test(t) ? 'Chainring' : /cassette|sprocket/.test(t) ? 'Cassette' : /bottom bracket|bb/.test(t) ? 'Bottom Bracket' : /bar tape|bartape/.test(t) ? 'Bar Tape' : /grip/.test(t) ? 'Grips' : /pedal/.test(t) ? 'Pedals' : /cleat/.test(t) ? 'Cleats' : /valve/.test(t) ? 'Valve' : /chain/.test(t) ? 'Chain' : /clamp|seatpost collar|seat collar/.test(t) ? 'Seatpost Clamp' : /bolt|screw|spacer|washer/.test(t) ? 'Hardware' : /cage|bottle holder/.test(t) ? 'Bottle Cage' : /bell/.test(t) ? 'Bell' : /fender|mudguard/.test(t) ? 'Fender' : /hanger/.test(t) ? 'Mech Hanger' : 'Component';
    specs['Compatibility'] = /shimano/.test(t) ? 'Shimano' : /sram/.test(t) ? 'SRAM' : /campagnolo/.test(t) ? 'Campagnolo' : /rohloff/.test(t) ? 'Rohloff' : 'Universal';
    specs['Standard'] = /presta/.test(t) ? 'Presta' : /schrader/.test(t) ? 'Schrader' : /1x|narrow.?wide/.test(t) ? '1x Narrow-Wide' : /boost/.test(t) ? 'Boost' : 'Standard';
  }
  return specs;
}

function categorizeProduct(title, store) {
  const t = title.toLowerCase(); let bestCat = null; let bestScore = 0;
  for (const cat of CATEGORIES) {
    let excluded = false;
    for (const ex of cat.exclude) { if (t.includes(ex.toLowerCase())) { excluded = true; break; } }
    if (excluded) continue;
    let score = 0;
    for (const kw of cat.keywords) { if (t.includes(kw.toLowerCase())) { score += kw.split(' ').length; } }
    if (score > bestScore) { bestScore = score; bestCat = cat.slug; }
  }
  if (bestScore > 0) return bestCat;
  if (LOCK_BRAND_STORES.includes(store)) return 'bike-locks';
  return null;
}

function isBlacklisted(title) { return BLACKLIST.some(re => re.test(title)); }

function processProducts() {
  const raw = JSON.parse(fs.readFileSync(RAW_FILE, 'utf-8'));
  console.log('Loading ' + raw.length + ' raw products...');

  const filtered = [];
  const seenHandles = new Set();
  for (const p of raw) {
    const title = (p.title || '').trim();
    if (!title || title === 'Default Title') continue;
    if (seenHandles.has(p.handle)) continue;
    seenHandles.add(p.handle);
    if (isBlacklisted(title)) continue;
    if (INTL_FILTER.test(title)) continue;
    if (!isAvailable(p)) continue;
    const images = getImages(p);
    if (images.length === 0) continue;
    const price = getPrice(p);
    if (price <= 0 || price > 2000) continue;
    const category = categorizeProduct(title, p._source_store);
    if (!category) continue;
    filtered.push({ title, handle: p.handle, category, price, images, rawProduct: p });
  }
  console.log('After filtering: ' + filtered.length + ' products');

  const byCategory = {};
  for (const cat of CATEGORIES) { byCategory[cat.slug] = []; }
  filtered.sort((a, b) => {
    const aImgs = a.images.length >= 2 ? 1 : 0;
    const bImgs = b.images.length >= 2 ? 1 : 0;
    if (aImgs !== bImgs) return bImgs - aImgs;
    return a.price - b.price;
  });
  for (const p of filtered) {
    if (byCategory[p.category].length >= CAP_PER_CATEGORY) continue;
    byCategory[p.category].push(p);
  }

  let total = 0;
  for (const cat of CATEGORIES) {
    console.log('  ' + cat.slug + ': ' + byCategory[cat.slug].length);
    total += byCategory[cat.slug].length;
  }
  console.log('Total selected: ' + total);

  const processed = [];
  let skuCounter = 1;
  for (const cat of CATEGORIES) {
    const products = byCategory[cat.slug];
    const prefix = cat.slug.split('-').map(w => w[0].toUpperCase()).join('').slice(0, 3);
    for (const p of products) {
      const sku = 'CLS-' + prefix + '-' + String(skuCounter).padStart(4, '0');
      skuCounter++;
      let desc = stripHtml(p.rawProduct.body_html) || stripHtml(p.rawProduct.description) || '';
      if (desc.startsWith('.tr-pdp') || desc.startsWith('{') || desc.length < 20 || desc.includes('max-width:')) {
        desc = p.title + '. Premium cycling ' + cat.name.toLowerCase() + ' from Chainline Supply. Engineered for road, gravel, and commuter rides with precision fit and ride-ready durability.';
      }
      let description = desc.length > 500 ? desc.slice(0, 497) + '...' : desc;
      description = description.replace(/READ MORE\s*/i, ' ').replace(/\s+/g, ' ').trim();
      while (description.length < 120) {
        description += ' Built for riders who demand precision and reliability from every part on their bike.';
      }
      description = description.slice(0, 500);
      const material = inferMaterial(p.title);
      const specs = inferSpecs(p.title, cat.slug);
      const variants = [];
      if (p.rawProduct.variants && p.rawProduct.variants.length > 0) {
        for (const v of p.rawProduct.variants.slice(0, 4)) {
          const vTitle = (v.title || 'One Size').trim();
          if (vTitle === 'Default Title') {
            variants.push({ id: p.handle + '-default', title: 'One Size', price: parseFloat(v.price) || p.price, available: v.available !== false, material, size: 'Standard' });
          } else {
            let vMaterial = material; let vSize = vTitle;
            const sizeMatch = vTitle.match(/\b(XS|S|M|L|XL|XXL|Small|Medium|Large|One Size|Standard|Universal)\b/i);
            if (sizeMatch) { vSize = sizeMatch[0]; const remaining = vTitle.replace(sizeMatch[0], '').replace(/[-\u2013\u2014,]/g, '').trim(); if (remaining) vMaterial = remaining; }
            variants.push({ id: p.handle + '-' + v.id, title: vTitle, price: parseFloat(v.price) || p.price, available: v.available !== false, material: vMaterial, size: vSize });
          }
        }
      }
      if (variants.length === 0) {
        variants.push({ id: p.handle + '-default', title: 'One Size', price: p.price, available: true, material, size: 'Standard' });
      }

      const safeId = p.handle.replace(/[^a-zA-Z0-9]/g, '');
      const localImages = p.images.map((url, idx) => '/products/' + PREFIX + '-' + safeId + '-' + idx + '.jpg');

      const clampPrice = (v) => Math.max(3.99, Math.round(v * 100) / 100);
      for (const v of variants) v.price = clampPrice(v.price);

      processed.push({
        id: p.handle,
        title: p.title,
        description,
        price: clampPrice(p.price),
        categorySlug: cat.slug,
        images: localImages,
        rating: 0,
        reviewCount: 0,
        reviews: [],
        sku,
        material,
        specs,
        variants,
      });
    }
  }

  const ts = "export interface ProductVariant {\n  id: string;\n  title: string;\n  price: number;\n  available: boolean;\n  material: string;\n  size: string;\n}\n\nexport interface Product {\n  id: string;\n  title: string;\n  description: string;\n  price: number;\n  compareAtPrice?: number;\n  categorySlug: string;\n  images: string[];\n  rating: number;\n  reviewCount: number;\n  reviews: never[];\n  sku: string;\n  material: string;\n  specs: Record<string, string>;\n  variants: ProductVariant[];\n}\n\nexport const allProducts: Product[] = " + JSON.stringify(processed, null, 2) + ";\n\nexport const categories = " + JSON.stringify(CATEGORIES.map(c => ({ slug: c.slug, name: c.name })), null, 2) + ";\n";

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, ts);

  const cdnCount = (ts.match(/cdn\.shopify\.com/g) || []).length;
  console.log('\nGenerated ' + OUTPUT_FILE);
  console.log('Products: ' + processed.length);
  console.log('CDN references: ' + cdnCount);
  console.log('File size: ' + (fs.statSync(OUTPUT_FILE).size / 1024).toFixed(1) + ' KB');

  let missing = 0;
  let totalImgs = 0;
  for (const p of processed) {
    for (const img of p.images) {
      totalImgs++;
      const diskPath = path.join(__dirname, 'public', img);
      if (!fs.existsSync(diskPath)) missing++;
    }
  }
  console.log('Images on disk: ' + (totalImgs - missing) + '/' + totalImgs + ' (missing: ' + missing + ')');
}

processProducts();