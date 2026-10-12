'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Package, RotateCcw, Truck } from 'lucide-react';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { ProductCard } from '@/components/product/ProductCard';
import { allProducts, categories } from '@/lib/data/products';
import { featuredProducts, roadPicks, selectProducts, categoryName } from '@/lib/catalog';
import { formatPrice } from '@/lib/format';
import { siteConfig } from '@/config/site';

const heroProduct = selectProducts(['frame-bag-small'])[0];
const TRUST_SIGNALS = [
  { icon: Truck, label: `Shipping on us at $${siteConfig.shipping.freeThreshold}`, sub: 'Standard shipping · contiguous US', href: '/shipping' },
  { icon: RotateCcw, label: `${siteConfig.returnsWindowDays}-day return window`, sub: 'See eligibility and return details', href: '/returns' },
  { icon: Package, label: `${allProducts.length} parts. ${categories.length} categories.`, sub: 'Find the next piece of your setup', href: '/shop' },
];
const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  'mounts-accessories': 'Keep your devices in reach.',
  'bike-locks': 'For the stops along the way.',
  'bike-bags': 'A place for what comes with you.',
  'pumps-tools': 'For adjustments and roadside repairs.',
  'care-maintenance': 'Clean, lubricate, look after your bike.',
  'components-bits': 'The small pieces that finish the setup.',
};
const RIDE_GUIDE = [
  { title: 'Make room.', desc: 'Choose a bag for your frame, your essentials, and the distance ahead.', category: 'bike-bags' },
  { title: 'Find your fit.', desc: 'Check your handlebar, device, and mounting points before choosing a mount.', category: 'mounts-accessories' },
  { title: 'Bring the fix.', desc: 'Match your pump and tools to the valves and hardware on your bike.', category: 'pumps-tools' },
];
const BRAND_PROOF = [
  { title: 'Fit comes first.', desc: 'Compare the product details with your bike and device before you order.' },
  { title: 'Details matter.', desc: 'Look through the gallery, available options, and product description.' },
  { title: 'Ask before you add.', desc: 'Need help deciding? Send us the product and your compatibility question.' },
];

function ElevationProfile() {
  return (
    <div className="elevation-diagram" aria-hidden="true">
      <div className="flex justify-between text-xs uppercase tracking-widest"><span>Out</span><span>Onward</span><span>Home</span></div>
      <svg viewBox="0 0 640 220" fill="none" className="w-full my-5">
        {[45, 90, 135, 180].map(y => <path key={y} d={`M0 ${y}H640`} stroke="var(--border)" strokeDasharray="2 6" />)}
        <path d="M0 185C75 180 86 119 150 128S232 164 285 89S374 138 439 62S555 111 640 55" stroke="var(--accent)" strokeWidth="3" className="elevation-path" />
        <path d="M0 185C75 180 86 119 150 128S232 164 285 89S374 138 439 62S555 111 640 55V220H0Z" fill="var(--accent-glow)" className="elevation-fill" />
      </svg>
      <p className="text-xs text-text-secondary">A line for the ride ahead. An illustrative elevation profile.</p>
    </div>
  );
}

function FeaturedCarousel() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const featured = featuredProducts[active];
  return (
    <div className="featured-carousel" aria-roledescription="carousel" aria-label="Featured accessories">
      <div className="featured-stage">
        <Link href={`/product/${featured.id}`} className="featured-image" aria-label={`View ${featured.title}`}>
          <Image src={featured.images[featured.id === 'out-front-mount' ? 5 : 0]} alt={featured.title} fill sizes="(max-width: 767px) 90vw, 55vw" className="object-contain mix-blend-multiply" />
          <span className="featured-image-index" aria-hidden="true">{String(active + 1).padStart(2, '0')}</span>
        </Link>
        <div className="featured-info">
          <div className="flex items-center justify-between gap-4 mb-10">
            <span className="eyebrow text-text-secondary">{categoryName(featured.categorySlug)}</span>
            <div className="flex gap-1">
              <button onClick={() => setActive((active + featuredProducts.length - 1) % featuredProducts.length)} className="icon-button border border-border" aria-label="Previous product"><ChevronLeft size={18} /></button>
              <button onClick={() => setActive((active + 1) % featuredProducts.length)} className="icon-button border border-border" aria-label="Next product"><ChevronRight size={18} /></button>
            </div>
          </div>
          <motion.div key={featured.id} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.35, ease: [0.32, 0.72, 0, 1] }}>
            <p className="text-xs text-text-secondary mb-4">{featured.sku}</p>
            <h3 className="font-display font-semibold text-3xl md:text-4xl leading-tight tracking-tight">{featured.title}</h3>
            <p className="text-2xl tabular mt-5 mb-8">{formatPrice(featured.price)}</p>
            <Link href={`/product/${featured.id}`} className="btn-brand">View product <ArrowRight size={16} /></Link>
          </motion.div>
          <p className="sr-only" aria-live="polite">Product {active + 1} of {featuredProducts.length}: {featured.title}</p>
        </div>
      </div>
      <div className="featured-selector" aria-label="Choose a featured product">
        {featuredProducts.map((product, index) => (
          <button key={product.id} onClick={() => setActive(index)} aria-pressed={active === index} className={active === index ? 'is-active' : ''}>
            <span className="tabular text-xs">{String(index + 1).padStart(2, '0')}</span><span>{product.title}</span><ArrowUpRight size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero dark-surface">
        <div className="home-hero-media" aria-hidden="true">
          {/* Already compressed to WebP; preserve enough pixels for the tall mobile cover crop. */}
          <Image src="/products/editorial/chainline-open-road.webp" alt="" fill preload unoptimized sizes="100vw" className="hero-photograph" />
        </div>
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow text-[var(--slate-text-secondary)] mb-6">Cycling accessories. Considered.</p>
            <h1>Ride further.<br /><span>Carry less<br className="hidden lg:block" /> worry.</span></h1>
            <p className="hero-description">Good gear, in the right place. Accessories for your commute, your weekend loop, and the miles between.</p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 mt-8">
              <Link href="/shop" className="btn-brand">Shop all <ArrowUpRight size={17} /></Link>
              <Link href="#the-lanes" className="text-link">Find your category <ArrowRight size={16} /></Link>
            </div>
          </div>
          <Link href={`/product/${heroProduct.id}`} className="hero-product" aria-label={`Explore ${heroProduct.title}, ${formatPrice(heroProduct.price)}`}>
            <span className="hero-product-image"><Image src={heroProduct.images[0]} alt="" fill sizes="76px" className="object-contain mix-blend-multiply" /></span>
            <span className="hero-product-caption"><span className="hero-product-label">In the collection</span><strong>{heroProduct.title}</strong><span className="hero-product-price">{formatPrice(heroProduct.price)}</span></span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </div>
        <div className="chainline-band hero-chain" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <span key={i} className={i % 3 === 0 ? 'chain-node bg-accent' : i % 3 === 1 ? 'chain-node--alt bg-slate-text' : 'chain-bar bg-slate-border'} />)}</div>
      </section>

      <section className="store-promises" aria-label="Store promises">
        <div className="site-container promise-row">{TRUST_SIGNALS.map(({ icon: Icon, label, sub, href }) => <Link href={href} key={label}><Icon size={20} strokeWidth={1.5} /><span><strong>{label}</strong><small>{sub}</small></span><ArrowUpRight size={15} /></Link>)}</div>
      </section>

      <section id="the-lanes" className="site-container section-space lanes-section">
        <RevealOnScroll><div className="lanes-intro"><span className="eyebrow text-accent-dim">The lanes / {String(categories.length).padStart(2, '0')}</span><h2 className="section-title mt-5">A place for<br />every part.</h2><p className="text-text-secondary mt-5 max-w-xs">Start with what your bike needs next.</p><Link href="/shop" className="text-link mt-6">Shop all <ArrowRight size={16} /></Link></div></RevealOnScroll>
        <div className="lane-list">{categories.map((category, index) => <RevealOnScroll key={category.slug} delay={index * 0.025} y={10}><Link href={`/shop?cat=${category.slug}`} className="lane-stripe"><span className="lane-stripe__index">{String(index + 1).padStart(2, '0')}</span><span><span className="lane-stripe__name">{category.name}</span><span className="lane-stripe__description">{CATEGORY_DESCRIPTIONS[category.slug]}</span></span><span className="flex items-center gap-5"><span className="lane-stripe__count">{allProducts.filter(p => p.categorySlug === category.slug).length} parts</span><ArrowUpRight size={18} /></span></Link></RevealOnScroll>)}</div>
      </section>

      <section className="section-space section-elevated">
        <div className="site-container"><RevealOnScroll><div className="section-heading-row"><h2 className="section-title">A closer look.</h2><span className="text-sm text-text-secondary">A few places to start.</span></div><FeaturedCarousel /></RevealOnScroll></div>
      </section>

      <section className="site-container section-space ride-guide">
        <figure className="guide-image-wrap"><div className="guide-image"><Image src="/products/editorial/chainline-before-the-ride.webp" alt="An editorial cycling scene: a bicycle beside a sunlit stone wall, ready for the road ahead." fill sizes="(max-width: 767px) 90vw, 45vw" className="object-cover" /></div><figcaption className="guide-caption"><span className="eyebrow">Before the miles.</span><span>Make room for the ride ahead.</span></figcaption></figure>
        <div><RevealOnScroll><h2 className="section-title mb-8">Build your<br />ride kit.</h2></RevealOnScroll>{RIDE_GUIDE.map((step, index) => <RevealOnScroll key={step.title} delay={index * 0.05}><Link className="guide-step" href={`/shop?cat=${step.category}`}><span className="eyebrow text-accent-dim">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.desc}</p></div><ArrowUpRight size={18} /></Link></RevealOnScroll>)}</div>
      </section>

      <section className="dark-surface section-space standards-section">
        <div className="site-container standards-grid"><RevealOnScroll><span className="eyebrow text-[var(--slate-text-secondary)]">The considered setup</span><h2 className="section-title mt-6">Small details.<br />Better rides.</h2><Link href="/contact" className="text-link mt-8">Talk through your setup <ArrowUpRight size={16} /></Link></RevealOnScroll><div>{BRAND_PROOF.map((item, index) => <article key={item.title} className="standard-row"><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.desc}</p></div></article>)}</div></div>
      </section>

      <section className="site-container section-space story-section">
        <RevealOnScroll><h2 className="section-title">The ride is yours.<br />Make room for it.</h2><p className="text-text-secondary mt-6 max-w-[50ch]">Chainline Supply brings mounts, bags, locks, repair tools, care products, and small components into one place. Start with your bike. Build from there.</p><Link href="/about" className="text-link mt-6">About Chainline Supply <ArrowRight size={16} /></Link></RevealOnScroll><RevealOnScroll delay={0.12}><ElevationProfile /></RevealOnScroll>
      </section>

      {/* Product-led recommendations, without fabricated reviews or ratings. */}
      <section className="site-container section-space pt-0">
        <div className="section-heading-row"><h2 className="section-title">Along for the ride.</h2><Link href="/shop" className="text-link">Shop all <ArrowRight size={16} /></Link></div>
        <div className="rider-picks grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{roadPicks.map((product, index) => <RevealOnScroll key={product.id} delay={index * 0.06}><ProductCard product={product} /></RevealOnScroll>)}</div>
      </section>
    </div>
  );
}
