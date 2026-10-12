'use client';

import { Suspense, useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Search } from 'lucide-react';
import { allProducts, categories } from '@/lib/data/products';
import { catalogProducts } from '@/lib/catalog';
import { ProductCard } from '@/components/product/ProductCard';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentCat = searchParams.get('cat') || '';
  const sort = searchParams.get('sort') || 'featured';
  const [visible, setVisible] = useState(24);
  const reduce = useReducedMotion();
  useEffect(() => { setVisible(24); }, [currentCat, sort]);
  const filtered = useMemo(() => {
    const products = currentCat ? allProducts.filter(product => product.categorySlug === currentCat) : allProducts;
    if (sort === 'price-low') return [...products].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') return [...products].sort((a, b) => b.price - a.price);
    if (sort === 'name') return [...products].sort((a, b) => a.title.localeCompare(b.title));
    return catalogProducts(products);
  }, [currentCat, sort]);
  const updateFilters = (cat: string, nextSort: string) => {
    const params = new URLSearchParams();
    if (cat) params.set('cat', cat);
    if (nextSort !== 'featured') params.set('sort', nextSort);
    router.push(`/shop${params.size ? `?${params}` : ''}`, { scroll: false });
  };
  const handleCategoryChange = (slug: string) => updateFilters(slug, sort);
  const category = categories.find(item => item.slug === currentCat);

  return (
    <div className="site-container catalog-page">
      <div className="page-masthead"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Shop</span></nav><h1>{category?.name || (currentCat ? 'Category not found' : 'The whole kit.')}</h1><p>{currentCat ? 'Find the right part. Check the fit. Make it yours.' : 'From the first bolt to the last zip. Explore the parts that make a bike your bike.'}</p></div>
      <div className="category-filter" role="group" aria-label="Filter products by category"><button onClick={() => handleCategoryChange('')} aria-pressed={!currentCat}>All accessories <span>{allProducts.length}</span></button>{categories.map(item => <button key={item.slug} onClick={() => handleCategoryChange(item.slug)} aria-pressed={currentCat === item.slug}>{item.name}<span>{allProducts.filter(product => product.categorySlug === item.slug).length}</span></button>)}</div>
      <div className="catalog-toolbar"><p role="status" className="tabular"><strong>{filtered.length}</strong> {filtered.length === 1 ? 'product' : 'products'}</p><div className="flex items-center gap-4"><Link href="/search" className="icon-button" aria-label="Search products"><Search size={18} /></Link><label htmlFor="sort-products" className="sr-only">Sort products</label><select id="sort-products" value={sort} onChange={e => updateFilters(currentCat, e.target.value)} className="catalog-sort"><option value="featured">Featured</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option><option value="name">Name: A–Z</option></select></div></div>
      <h2 className="sr-only">Products</h2>
      <AnimatePresence mode="wait"><motion.div key={currentCat + sort} initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18, ease: [0.32, 0.72, 0, 1] }} className="catalog-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">{filtered.slice(0, visible).map((product, index) => <motion.div key={product.id} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : Math.min(index, 5) * 0.025, ease: [0.32, 0.72, 0, 1] }}><ProductCard product={product} priority={index < 3} /></motion.div>)}</motion.div></AnimatePresence>
      {filtered.length === 0 ? <div className="empty-state"><h2>No products found</h2><p>Choose another category to explore the catalog.</p><button onClick={() => handleCategoryChange('')} className="btn-brand">View all products <ArrowRight size={16} /></button></div> : <div className="catalog-more"><p className="text-sm text-text-secondary">Showing {Math.min(visible, filtered.length)} of {filtered.length} products</p>{visible < filtered.length && <button className="btn-outline" onClick={() => setVisible(value => value + 24)}>Load more <ArrowDown size={16} /></button>}</div>}
    </div>
  );
}

function ShopFallback() {
  return <div className="site-container"><div className="page-masthead"><h1>Shop accessories</h1><p>Find the next part for your ride.</p></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <div key={index} className="skeleton-shimmer aspect-square rounded-md" />)}</div></div>;
}

export default function ShopPage() {
  return <Suspense fallback={<ShopFallback />}><ShopContent /></Suspense>;
}
