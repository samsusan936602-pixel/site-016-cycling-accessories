'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';
import { formatPrice } from '@/lib/format';
import { siteConfig } from '@/config/site';

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= siteConfig.shipping.freeThreshold || subtotal === 0 ? 0 : siteConfig.shipping.standardRate;
  const remaining = Math.max(0, siteConfig.shipping.freeThreshold - subtotal);
  if (!items.length) return <div className="site-container empty-state empty-page"><ShoppingBag size={44} strokeWidth={1.5} /><h1>A little room for your next ride.</h1><p>Your cart is empty. Explore accessories for your bike, then come back here to finish your kit.</p><Link href="/shop" className="btn-brand">Start shopping <ArrowRight size={16} /></Link></div>;
  return <div className="site-container cart-page"><div className="page-masthead"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/shop">Shop</Link><span>/</span><span>Cart</span></nav><h1>Your ride kit.</h1><p>{items.reduce((sum, item) => sum + item.quantity, 0)} items. One step closer to heading out.</p></div>
    <div className="cart-layout"><section aria-label="Cart items" className="cart-lines">{items.map(item => <article key={item.variantId} className="cart-line"><Link href={`/product/${item.productId}`} className="cart-line-image"><Image src={item.image} alt={item.title} fill sizes="(max-width: 639px) 80px, 140px" className="object-contain mix-blend-multiply" /></Link><div className="min-w-0"><h2><Link href={`/product/${item.productId}`}>{item.title}</Link></h2><p className="text-sm text-text-secondary mt-1">{item.variantTitle}</p><div className="flex flex-wrap items-center justify-between gap-3 mt-5"><div className="quantity-control"><button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} aria-label={`Decrease quantity of ${item.title}`}><Minus size={15} /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} aria-label={`Increase quantity of ${item.title}`}><Plus size={15} /></button></div><span className="tabular">{formatPrice(item.price * item.quantity)}</span></div></div><button onClick={() => removeItem(item.variantId)} className="icon-button" aria-label={`Remove ${item.title}`}><Trash2 size={17} /></button></article>)}</section>
      <aside className="order-summary"><h2>Order summary</h2><p className="shipping-note">{remaining > 0 ? `${formatPrice(remaining)} away from free standard shipping.` : 'Your kit qualifies for free standard shipping.'}<small>Contiguous US. Final shipping at checkout.</small></p><dl className="summary-totals"><div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div><div><dt>Shipping estimate</dt><dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div><div className="summary-total"><dt>Before tax</dt><dd>{formatPrice(subtotal + shipping)}</dd></div></dl><Link href="/checkout" className="btn-brand w-full mt-6">Checkout <ArrowRight size={16} /></Link><p className="text-xs text-text-secondary mt-3">Guest checkout available.</p><Link href="/shop" className="text-link mt-3">Continue shopping</Link></aside>
    </div>
  </div>;
}
