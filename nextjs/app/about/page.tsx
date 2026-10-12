import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { allProducts, categories } from '@/lib/data/products';
import { selectProducts } from '@/lib/catalog';
import { siteConfig } from '@/config/site';

export const metadata = {
  title: 'About — Chainline Supply',
  alternates: { canonical: '/about' },
  description: 'Explore Chainline Supply: cycling accessories, useful product details, and parts for your next setup.',
};

export default function AboutPage() {
  const product = selectProducts(['top-tube-bag'])[0];
  return <div className="site-container"><div className="page-masthead"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>About</span></nav><h1>More ride.<br />Less overthinking.</h1><p>Useful parts. A considered setup. Room for the long way home.</p></div><section className="about-grid"><div className="about-photo"><Image src={product.images[0]} alt="Restrap top tube bag fitted behind a bicycle handlebar" fill sizes="(max-width: 767px) 90vw, 50vw" className="object-cover mix-blend-multiply" /><Link href={`/product/${product.id}`} className="about-photo-caption">{product.title}<ArrowUpRight size={18} /></Link></div><div className="about-copy"><h2>Start with your bike.<br />Build from there.</h2><p>Chainline Supply brings together the smaller parts of cycling: a place for your phone, a bag for your essentials, a tool for the adjustment you need to make.</p><p>Browse {allProducts.length} accessories across {categories.length} categories. Compare the details, look through the product images, and choose the options that suit your setup.</p><p>Unsure about a mounting point or a measurement? Contact us with the product name and your bike details before ordering.</p><Link href="/shop" className="btn-brand mt-3">Explore the catalog <ArrowRight size={16} /></Link></div></section><section className="about-facts section-space"><div><strong>{allProducts.length}</strong><p>Products in the catalog</p></div><div><strong>{categories.length}</strong><p>Ways to find your next part</p></div><div><strong>{siteConfig.returnsWindowDays} days</strong><p><Link href="/returns" className="link-underline">Return window and eligibility</Link></p></div></section></div>;
}
