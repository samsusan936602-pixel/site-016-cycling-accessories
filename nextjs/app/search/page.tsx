'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, ArrowRight, X } from 'lucide-react';
import { allProducts, categories } from '@/lib/data/products';
import { catalogProducts } from '@/lib/catalog';
import { ProductCard } from '@/components/product/ProductCard';

function SearchResults({ query }: { query: string }) {
  const router = useRouter();
  const [input, setInput] = useState(query);
  const [category, setCategory] = useState('');
  const [visible, setVisible] = useState(24);
  const lower = query.toLowerCase();
  const results = catalogProducts(allProducts.filter(product => (!category || product.categorySlug === category) && `${product.title} ${product.description} ${product.sku}`.toLowerCase().includes(lower)));
  return <div className="site-container catalog-page">
    <div className="page-masthead"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Search</span></nav><h1>Find your next part.</h1><form role="search" className="search-form" onSubmit={event => { event.preventDefault(); router.push(`/search?q=${encodeURIComponent(input.trim())}`); }}><label htmlFor="catalog-query" className="field-label">Search products</label><div className="flex gap-3"><input id="catalog-query" type="search" value={input} onChange={event => setInput(event.target.value)} placeholder="Product name, description or SKU" className="input-brand" /><button className="btn-brand" aria-label="Search products"><Search size={19} /></button></div></form></div>
    <div className="category-filter" role="group" aria-label="Filter search results"><button onClick={() => { setCategory(''); setVisible(24); }} aria-pressed={!category}>All categories</button>{categories.map(item => <button key={item.slug} onClick={() => { setCategory(item.slug); setVisible(24); }} aria-pressed={category === item.slug}>{item.name}</button>)}</div>
    <div className="catalog-toolbar"><p role="status"><strong>{results.length}</strong> {query ? <>results for “{query}”</> : 'products to explore'}</p>{(query || category) && <Link href="/search" className="text-link" onClick={() => { setCategory(''); setInput(''); setVisible(24); }}>Clear <X size={14} /></Link>}</div>
    <h2 className="sr-only">Search results</h2>
    {results.length ? <><div className="catalog-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">{results.slice(0, visible).map((product, index) => <ProductCard key={product.id} product={product} priority={index < 3} />)}</div><div className="catalog-more"><p>Showing {Math.min(visible, results.length)} of {results.length} products</p>{visible < results.length && <button className="btn-outline" onClick={() => setVisible(value => value + 24)}>Load more</button>}</div></> : <div className="empty-state"><Search size={32} strokeWidth={1.5} /><h2>No products found</h2><p>Try a shorter product name, check the spelling, or browse another category.</p><Link href="/shop" className="btn-brand">Shop all <ArrowRight size={16} /></Link></div>}
  </div>;
}

function SearchContent() {
  const searchParams = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  return <SearchResults key={query} query={query} />;
}

export default function SearchPage() {
  return <Suspense fallback={<div className="site-container"><div className="page-masthead"><h1>Search products</h1></div><div className="skeleton-shimmer h-14 rounded-md" aria-hidden="true" /></div>}><SearchContent /></Suspense>;
}
