'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { X, Plus, Minus, Trash2, ShoppingBag, Lock, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';
import { formatPrice } from '@/lib/format';
import { allProducts } from '@/lib/data/products';
import { catalogProducts } from '@/lib/catalog';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, addItem } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!isOpen || !mounted || !panel.current) return;
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    const background = [...document.querySelectorAll<HTMLElement>('header, main, footer, .dock-nav, .cookie-notice')].map(element => ({ element, inert: element.inert }));
    const focusables = () => [...(panel.current?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input:not(:disabled), [tabindex="0"]') || [])].filter(element => element.getClientRects().length > 0);
    focusables()[0]?.focus();
    background.forEach(({ element }) => { element.inert = true; });
    document.body.style.overflow = 'hidden';
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); closeCart(); return; }
      if (event.key !== 'Tab') return;
      const targets = focusables();
      const first = targets[0];
      const last = targets[targets.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panel.current?.contains(document.activeElement))) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !panel.current?.contains(document.activeElement))) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = oldOverflow;
      background.forEach(({ element, inert }) => { element.inert = inert; });
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, [isOpen, mounted, closeCart]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const inCart = new Set(items.map(item => item.productId));
  const cartCategories = new Set(items.map(item => item.categorySlug));
  const recommendations = catalogProducts(allProducts.filter(product => cartCategories.has(product.categorySlug) && !inCart.has(product.id) && product.variants.some(variant => variant.available))).slice(0, 3);

  return <AnimatePresence>{mounted && isOpen && <>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2, ease: [0.32, 0.72, 0, 1] }} onClick={closeCart} className="fixed inset-0 z-[70] bg-slate/50 backdrop-blur-sm" aria-hidden="true" />
    <motion.div ref={panel} initial={reduce ? false : { y: '-100%' }} animate={{ y: 0 }} exit={reduce ? { opacity: 0 } : { y: '-100%' }} transition={{ duration: reduce ? 0 : 0.4, ease: [0.32, 0.72, 0, 1] }} className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div className="drawer-heading"><div className="flex items-center gap-3"><ShoppingBag size={20} /><h2 id="drawer-title">Your ride kit <span className="text-text-secondary">({count})</span></h2></div><button onClick={closeCart} className="icon-button" aria-label="Close cart"><X size={20} /></button></div>
      {items.length === 0 ? <div className="empty-state"><ShoppingBag size={36} strokeWidth={1.5} /><h3>Your cart is empty</h3><p>Find the next piece of your setup.</p><Link href="/shop" onClick={closeCart} className="btn-brand">Start shopping <ArrowRight size={16} /></Link></div> : <>
        <div className="drawer-body">
          <div className="drawer-items">{items.map(item => <article key={item.variantId} className="drawer-item"><Link href={`/product/${item.productId}`} onClick={closeCart} className="drawer-item-image"><Image src={item.image} alt={item.title} fill sizes="100px" className="object-contain mix-blend-multiply" /></Link><div className="min-w-0"><h3><Link href={`/product/${item.productId}`} onClick={closeCart}>{item.title}</Link></h3><p className="text-xs text-text-secondary mt-1">{item.variantTitle}</p><div className="flex justify-between items-center gap-3 mt-3"><div className="quantity-control"><button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} aria-label={`Decrease quantity of ${item.title}`}><Minus size={14} /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} aria-label={`Increase quantity of ${item.title}`}><Plus size={14} /></button></div><span className="text-sm tabular">{formatPrice(item.price * item.quantity)}</span></div></div><button onClick={() => removeItem(item.variantId)} className="icon-button drawer-remove" aria-label={`Remove ${item.title}`}><Trash2 size={16} /></button></article>)}</div>
          {recommendations.length > 0 && <div className="drawer-recommendations"><h3>You might also need</h3><div className="recommendation-strip">{recommendations.map(product => { const variant = product.variants.find(item => item.available)!; return <article key={product.id}><Link href={`/product/${product.id}`} onClick={closeCart} className="recommendation-image"><Image src={product.images[0]} alt={product.title} fill sizes="64px" className="object-contain mix-blend-multiply" /></Link><div><Link href={`/product/${product.id}`} onClick={closeCart} className="text-xs line-clamp-2">{product.title}</Link><p className="text-xs text-text-secondary mt-1">{formatPrice(variant.price)} · {variant.title}</p></div><button className="icon-button" aria-label={`Add ${product.title}, ${variant.title} to cart`} onClick={() => addItem({ productId: product.id, title: product.title, price: variant.price, image: product.images[0], variantId: variant.id, variantTitle: variant.title, categorySlug: product.categorySlug })}><Plus size={16} /></button></article>; })}</div></div>}
        </div>
        <div className="drawer-summary dark-surface"><div><p className="text-sm">Subtotal <strong className="tabular ml-3 text-xl font-medium">{formatPrice(subtotal)}</strong></p><p className="text-xs text-[var(--slate-text-secondary)] mt-1">Shipping and estimated tax at checkout.</p></div><div className="flex gap-3"><Link href="/cart" onClick={closeCart} className="btn-outline">View cart</Link><Link href="/checkout" onClick={closeCart} className="btn-brand"><Lock size={15} /> Checkout</Link></div><button onClick={closeCart} className="text-xs underline underline-offset-4">Continue Shopping</button></div>
      </>}
    </motion.div>
  </>}</AnimatePresence>;
}
