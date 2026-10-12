const fs = require('fs');
const path = require('path');

const base = __dirname;
const results = [];

function check(name, condition, detail) {
  results.push({ name, pass: condition, detail: detail || '' });
}

// 1. globals.css checks
const css = fs.readFileSync(path.join(base, 'app/globals.css'), 'utf-8');
check('globals: @import tailwindcss', css.includes('@import "tailwindcss"'));
check('globals: :root variables', (css.match(/--[\w-]+:/g) || []).length >= 15, (css.match(/--[\w-]+:/g) || []).length + ' vars');
check('globals: @theme inline', css.includes('@theme inline'));
check('globals: @keyframes', (css.match(/@keyframes/g) || []).length >= 4, (css.match(/@keyframes/g) || []).length + ' keyframes');
check('globals: .btn-brand', css.includes('.btn-brand'));
check('globals: .btn-outline', css.includes('.btn-outline'));
check('globals: .btn-ghost', css.includes('.btn-ghost'));
check('globals: .card-brand', css.includes('.card-brand'));
check('globals: .glass', css.includes('.glass'));
check('globals: .glass-dark', css.includes('.glass-dark'));
check('globals: .input-brand', css.includes('.input-brand'));
check('globals: .skeleton-shimmer', css.includes('.skeleton-shimmer'));
check('globals: .divider-brand', css.includes('.divider-brand'));
check('globals: .glow-text', css.includes('.glow-text'));
check('globals: .glow-cta', css.includes('.glow-cta'));
check('globals: .link-underline', css.includes('.link-underline'));
check('globals: .noise-overlay', css.includes('.noise-overlay'));
check('globals: .line-clamp-1', css.includes('.line-clamp-1'));
check('globals: .line-clamp-2', css.includes('.line-clamp-2'));
check('globals: prefers-reduced-motion', css.includes('prefers-reduced-motion'));
check('globals: cubic-bezier', css.includes('cubic-bezier(0.32, 0.72, 0, 1)'));
check('globals: scrollbar styling', css.includes('::-webkit-scrollbar'));
check('globals: chainline-band', css.includes('.chainline-band'));
check('globals: spec-table', css.includes('.spec-table'));
check('globals: elevation-path', css.includes('.elevation-path'));
check('globals: named classes count', (css.match(/\.[a-z][-a-z0-9]+\s*{/g) || []).length >= 20, (css.match(/\.[a-z][-a-z0-9]+\s*{/g) || []).length + ' classes');

// 2. layout.tsx checks
const layout = fs.readFileSync(path.join(base, 'app/layout.tsx'), 'utf-8');
check('layout: Syne import', layout.includes('Syne'));
check('layout: Archivo import', layout.includes('Archivo'));
check('layout: font variables', layout.includes('display.variable') && layout.includes('body.variable'));
check('layout: ToastProvider', layout.includes('ToastProvider'));
check('layout: Header', layout.includes('Header'));
check('layout: Footer', layout.includes('Footer'));
check('layout: CartDrawer', layout.includes('CartDrawer'));
check('layout: CookieBanner', layout.includes('CookieBanner'));
check('layout: metadata', layout.includes('metadata'));
check('layout: bg var', layout.includes('bg-[var(--bg)]'));
check('layout: lang en', layout.includes('lang="en"'));

// 3. Header checks
const header = fs.readFileSync(path.join(base, 'components/layout/Header.tsx'), 'utf-8');
check('header: use client', header.includes("'use client'"));
check('header: bottom dock nav', header.includes('dock-nav'));
check('header: search expand', header.includes('searchOpen'));
check('header: User icon link', header.includes('/login') || header.includes('/account'));
check('header: cart count badge', header.includes('cartCount'));
check('header: chainline band', header.includes('chainline-band'));
check('header: AnimatePresence', header.includes('AnimatePresence'));
check('header: aria-label search', header.includes('aria-label="Search"'));
check('header: aria-label nav', header.includes('aria-label="Main navigation"'));

// 4. Footer checks
const footer = fs.readFileSync(path.join(base, 'components/layout/Footer.tsx'), 'utf-8');
check('footer: 5 columns', (footer.match(/grid-cols-2 md:grid-cols-5/g) || []).length > 0);
check('footer: PaymentIcons', footer.includes('PaymentIcons'));
check('footer: Do Not Sell link', footer.includes('Do Not Sell'));
check('footer: Prop65 link', footer.includes('/prop65'));
check('footer: Cookie link', footer.includes('/cookie-policy'));
check('footer: Accessibility link', footer.includes('/accessibility'));
check('footer: address', footer.includes('address') && footer.includes('siteConfig'));
check('footer: MapPin icon', footer.includes('MapPin'));
check('footer: Phone icon', footer.includes('Phone'));
check('footer: Mail icon', footer.includes('Mail'));

// 5. ProductCard checks
const card = fs.readFileSync(path.join(base, 'components/product/ProductCard.tsx'), 'utf-8');
check('card: use client', card.includes("'use client'"));
check('card: skeleton z-0', card.includes('z-0'));
check('card: img z-10', card.includes('z-10'));
check('card: next/image', card.includes("from 'next/image'") || card.includes('from "next/image"'));
check('card: lazy (no eager)', !card.includes('loading="eager"'));
check('card: onLoad complete', card.includes('onLoad') && card.includes('setImgLoaded'));
check('card: priority prop', card.includes('priority'));
check('card: h-full flex-col', card.includes('h-full') && card.includes('flex-col'));
check('card: mt-auto', card.includes('mt-auto'));
check('card: SKU badge', card.includes('sku'));
check('card: spec table', card.includes('spec-table') || card.includes('specs'));
check('card: quick add button', card.includes('Quick') || card.includes('quick') || card.includes('handleQuickAdd'));
check('card: sold out overlay', card.includes('Sold Out') || card.includes('sold'));
check('card: AnimatePresence or motion', card.includes('motion'));
check('card: useToast', card.includes('useToast'));

// 6. CartDrawer checks
const cart = fs.readFileSync(path.join(base, 'components/cart/CartDrawer.tsx'), 'utf-8');
check('cart: use client', cart.includes("'use client'"));
check('cart: full-screen overlay', cart.includes('fixed inset-0'));
check('cart: AnimatePresence', cart.includes('AnimatePresence'));
check('cart: empty state', cart.includes('empty') || cart.includes('Your cart is empty'));
check('cart: quantity adjust', cart.includes('Minus') && cart.includes('Plus'));
check('cart: remove button', cart.includes('Trash2') || cart.includes('remove'));
check('cart: checkout link', cart.includes('/checkout'));
check('cart: continue shopping', cart.includes('Continue Shopping') || cart.includes('closeCart'));
check('cart: subtotal', cart.includes('subtotal') || cart.includes('Subtotal'));
check('cart: Lock icon', cart.includes('Lock'));

// 7. CookieBanner checks
const cookie = fs.readFileSync(path.join(base, 'components/layout/CookieBanner.tsx'), 'utf-8');
check('cookie: use client', cookie.includes("'use client'"));
check('cookie: necessary-only', cookie.includes('necessary') && !cookie.includes('Accept All'));
check('cookie: single button', (cookie.match(/<button/g) || []).length === 1, (cookie.match(/<button/g) || []).length + ' buttons');
check('cookie: localStorage', cookie.includes('localStorage'));

// 8. Homepage checks
const home = fs.readFileSync(path.join(base, 'app/page.tsx'), 'utf-8');
check('home: use client', home.includes("'use client'"));
check('home: 8 sections', (home.match(/<section/g) || []).length >= 7, (home.match(/<section/g) || []).length + ' sections');
check('home: FeaturedCarousel', home.includes('FeaturedCarousel'));
check('home: Trust Bar', home.includes('TRUST_SIGNALS'));
check('home: Categories grid', home.includes('categories') && home.includes('map'));
check('home: Featured products', home.includes('featured') && home.includes('ProductCard'));
check('home: Ride Guide', home.includes('RIDE_GUIDE'));
check('home: Brand Proof', home.includes('BRAND_PROOF'));
check('home: Brand Story', home.includes('ElevationProfile'));
check('home: Reviews', home.includes('review') || home.includes('paddock'));
check('home: RevealOnScroll', home.includes('RevealOnScroll'));
check('home: track map SVG', home.includes('svg') || home.includes('SVG'));
check('home: chainline band', home.includes('chainline-band'));

// 9. Shop page checks
const shop = fs.readFileSync(path.join(base, 'app/shop/page.tsx'), 'utf-8');
check('shop: Suspense', shop.includes('Suspense'));
check('shop: useSearchParams', shop.includes('useSearchParams'));
check('shop: button router.push', shop.includes('router.push') && shop.includes('button'));
check('shop: AnimatePresence', shop.includes('AnimatePresence'));
check('shop: sort dropdown', shop.includes('sort') && shop.includes('select'));
check('shop: category pills', shop.includes('handleCategoryChange'));
check('shop: product count', shop.includes('products') && shop.includes('length'));
check('shop: empty state', shop.includes('No products') || shop.includes('empty'));
check('shop: grid cols', shop.includes('grid-cols'));

// 10. Product detail checks
const pd = fs.readFileSync(path.join(base, 'app/product/[id]/page.tsx'), 'utf-8');
check('product: generateStaticParams', pd.includes('generateStaticParams'));
check('product: notFound', pd.includes('notFound'));
check('product: generateMetadata', pd.includes('generateMetadata'));
const pdc = fs.readFileSync(path.join(base, 'app/product/[id]/ProductDetailClient.tsx'), 'utf-8');
check('product: variant find available', pdc.includes('findIndex') && pdc.includes('available'));
check('product: image gallery', pdc.includes('selectedImage'));
check('product: quantity control', pdc.includes('quantity') && pdc.includes('Minus') && pdc.includes('Plus'));
check('product: add to cart', pdc.includes('addItem'));
check('product: related products', pdc.includes('related'));
check('product: spec table', pdc.includes('spec-table') || pdc.includes('specs'));
check('product: breadcrumb', pdc.includes('Home'));

// 11. Checkout checks
const co = fs.readFileSync(path.join(base, 'app/checkout/page.tsx'), 'utf-8');
check('checkout: 3 steps', co.includes('step') && (co.match(/step === \d/g) || []).length >= 3);
check('checkout: card holder name', co.includes('cardName') || co.includes('Cardholder'));
check('checkout: card number', co.includes('cardNumber'));
check('checkout: expiry', co.includes('cardExpiry') || co.includes('expiry') || co.includes('MM/YY'));
check('checkout: CVC', co.includes('cardCvc') || co.includes('CVC'));
check('checkout: card number format', co.includes('replace') && co.includes('16'));
check('checkout: Lock icon', co.includes('Lock'));
check('checkout: SSL text', co.includes('SSL') || co.includes('encrypted'));
check('checkout: PaymentIcons', co.includes('PaymentIcons'));
check('checkout: order summary', co.includes('summary') || co.includes('Summary'));
check('checkout: no demo text', !co.includes('demo') && !co.includes('Demo'));

// 12. config/site.ts checks
const config = fs.readFileSync(path.join(base, 'config/site.ts'), 'utf-8');
check('config: returnsWindowDays 7', config.includes('returnsWindowDays') && config.includes('7'));
check('config: 6 categories', (config.match(/slug:/g) || []).length >= 6, (config.match(/slug:/g) || []).length + ' cats');
check('config: navLinks', config.includes('navLinks'));
check('config: address', config.includes('500 Madison'));
check('config: email', config.includes('support@chainlinesupply'));
check('config: phone', config.includes('1-800'));
check('config: freeShipping threshold', config.includes('freeThreshold') && config.includes('75'));

// 13. products.ts checks
const ts = fs.readFileSync(path.join(base, 'lib/data/products.ts'), 'utf-8');
check('products: JSON.stringify format', ts.includes('JSON.stringify') || !ts.includes("'\\u"));
check('products: export allProducts', ts.includes('export const allProducts'));
check('products: export categories', ts.includes('export const categories'));
check('products: Product interface', ts.includes('export interface Product'));
check('products: ProductVariant interface', ts.includes('export interface ProductVariant'));
check('products: 0 CDN refs', !ts.includes('cdn.shopify.com'));
check('products: reviews never[]', ts.includes('never[]'));

// 14. Responsive design checks
check('responsive: shop grid sm:cols-2', shop.includes('sm:grid-cols-2'));
check('responsive: shop grid lg:cols-3', shop.includes('lg:grid-cols-3'));
check('responsive: footer grid', footer.includes('grid-cols-2') && footer.includes('md:grid-cols-5'));
check('responsive: header hidden sm', header.includes('hidden sm:block'));
check('responsive: home grid lg:cols-3', home.includes('lg:grid-cols-3'));
check('responsive: checkout lg:cols-3', co.includes('lg:grid-cols-3'));

// 15. postcss/eslint/tsconfig checks
check('postcss.config.mjs exists', fs.existsSync(path.join(base, 'postcss.config.mjs')));
check('eslint.config.mjs exists', fs.existsSync(path.join(base, 'eslint.config.mjs')));
check('tsconfig @/* path', fs.readFileSync(path.join(base, 'tsconfig.json'), 'utf-8').includes('\"@/*\"'));
check('next.config no output export', !fs.readFileSync(path.join(base, 'next.config.ts'), 'utf-8').includes("output: 'export'"));
check('package.json next ^16', /\"next\"\s*:\s*\"\^16/.test(fs.readFileSync(path.join(base, 'package.json'), 'utf-8')));

// Print results
let pass = 0, fail = 0;
console.log('=== FORMAT & STRUCTURE AUDIT ===\n');
for (const r of results) {
  const tag = r.pass ? 'PASS' : 'FAIL';
  console.log('[' + tag + '] ' + r.name + (r.detail ? ' (' + r.detail + ')' : ''));
  if (r.pass) pass++; else fail++;
}
console.log('\n=== ' + pass + '/' + results.length + ' PASS, ' + fail + ' FAIL ===');
process.exitCode = fail ? 1 : 0;
