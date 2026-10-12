'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Search, X, User, ShoppingBag, Home, Bike, Lock, Package, Store, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';
import { useAuthStore } from '@/lib/store/auth';

const DOCK_ITEMS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Shop', href: '/shop', icon: Store },
  { label: 'Locks', href: '/shop?cat=bike-locks', icon: Lock },
  { label: 'Bags', href: '/shop?cat=bike-bags', icon: Package },
  { label: 'Tools', href: '/shop?cat=pumps-tools', icon: Bike },
];

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const searchButton = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { items, isOpen, toggleCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { setSearchOpen(false); }, [pathname]);
  const cartCount = mounted ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;
  const closeSearch = () => { setSearchOpen(false); searchButton.current?.focus(); };

  return (
    <>
      <header className="site-header">
        <div className="site-container header-row">
          <Link href="/" aria-label="Chainline Supply home" className="brand-wordmark">CHAIN<span>LINE</span><small>SUPPLY</small></Link>
          <p className="hidden sm:block header-note">Parts for the ride ahead.</p>
          <div className="flex items-center gap-1">
            <button ref={searchButton} className="icon-button" aria-label="Search" aria-expanded={searchOpen} aria-controls="header-search" onClick={() => setSearchOpen(!searchOpen)}>{searchOpen ? <X size={19} /> : <Search size={19} />}</button>
            <Link href={mounted && isAuthenticated ? '/account' : '/login'} className="icon-button" aria-label="Account"><User size={19} /></Link>
            <button onClick={toggleCart} className="icon-button relative" aria-label={`Cart (${cartCount} items)`} aria-expanded={isOpen} aria-haspopup="dialog"><ShoppingBag size={19} />{cartCount > 0 && <span className="cart-count">{cartCount}</span>}</button>
          </div>
        </div>
        <AnimatePresence>{searchOpen && <motion.div id="header-search" initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2, ease: [0.32, 0.72, 0, 1] }} className="header-search" onKeyDown={e => { if (e.key === 'Escape') closeSearch(); }}>
          <form role="search" className="site-container" onSubmit={e => { e.preventDefault(); if (searchQuery.trim()) { router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`); setSearchOpen(false); } }}>
            <label htmlFor="global-search" className="field-label">Find a part for your ride</label>
            <div className="flex gap-3"><input id="global-search" autoFocus type="search" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Try a product, category or SKU" className="input-brand" /><button className="btn-brand" type="submit" aria-label="Submit search"><ArrowRight size={20} /></button></div>
          </form>
        </motion.div>}</AnimatePresence>
        <div className="chainline-band header-chain" aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <span key={i} className={i % 3 === 0 ? 'chain-node bg-accent' : i % 3 === 1 ? 'chain-node--alt bg-slate-text' : 'chain-bar bg-slate-border'} />)}</div>
      </header>
      <nav className="dock-nav glass-dark" aria-label="Main navigation">
        {DOCK_ITEMS.map(({ label, href, icon: Icon }) => {
          // Category shortcuts belong to the Shop section; exactly one section is active.
          const active = href === '/' ? pathname === '/' : href === '/shop' && (pathname === '/shop' || pathname.startsWith('/product/') || pathname === '/search');
          return <Link key={href} href={href} className={`dock-item ${active ? 'dock-item--active' : ''}`} aria-label={label} aria-current={active ? 'location' : undefined}><Icon size={16} aria-hidden="true" /><span>{label}</span></Link>;
        })}
        <button onClick={toggleCart} className={`dock-item relative ${pathname === '/cart' || pathname === '/checkout' ? 'dock-item--active' : ''}`} aria-label={`Cart (${cartCount} items)`} aria-expanded={isOpen} aria-haspopup="dialog"><ShoppingBag size={16} /><span>Cart</span>{cartCount > 0 && <span className="cart-count">{cartCount}</span>}</button>
      </nav>
    </>
  );
}
