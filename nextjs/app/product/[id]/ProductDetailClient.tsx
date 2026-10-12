'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, ArrowRight, ArrowUpRight, ShoppingBag, Truck, RotateCcw } from 'lucide-react';
import { allProducts, type Product } from '@/lib/data/products';
import { useCartStore } from '@/lib/store/cart';
import { useToast } from '@/components/ui/Toast';
import { ProductCard } from '@/components/product/ProductCard';
import { categoryName, catalogProducts } from '@/lib/catalog';
import { productDescription, supportedSpecs } from '@/lib/product-presentation';
import { formatPrice } from '@/lib/format';
import { siteConfig } from '@/config/site';

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(Math.max(0, product.variants.findIndex(variant => variant.available)));
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCartStore();
  const { notify } = useToast();
  const variant = product.variants[selectedVariantIdx] || product.variants[0];
  const isAvailable = variant?.available !== false;
  const related = catalogProducts(allProducts.filter(item => item.categorySlug === product.categorySlug && item.id !== product.id)).slice(0, 3);
  const description = productDescription(product);
  const specs = supportedSpecs(product);
  const handleAddToCart = () => {
    if (!isAvailable) return;
    addItem({ productId: product.id, title: product.title, price: variant.price, image: product.images[0], variantId: variant.id, variantTitle: variant.title, categorySlug: product.categorySlug }, quantity);
    notify(`${quantity} × ${product.title} added to cart`);
  };

  return <div className="site-container product-page">
    <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href={`/shop?cat=${product.categorySlug}`}>{categoryName(product.categorySlug)}</Link><span>/</span><span>{product.sku}</span></nav>
    <div className="product-detail-grid">
      <div className="product-gallery"><div className="product-main-image"><Image src={product.images[selectedImage] || product.images[0]} alt={`${product.title}, view ${selectedImage + 1}`} fill priority sizes="(max-width: 767px) 90vw, 55vw" className="object-contain mix-blend-multiply" /><span className="gallery-counter tabular">{String(selectedImage + 1).padStart(2, '0')} / {String(product.images.length).padStart(2, '0')}</span></div>
        {product.images.length > 1 && <div className="product-thumbnails" aria-label="Product image gallery">{product.images.map((image, index) => <button key={image} onClick={() => setSelectedImage(index)} aria-label={`Show ${product.title}, image ${index + 1}`} aria-pressed={selectedImage === index}><Image src={image} alt="" fill sizes="72px" className="object-contain mix-blend-multiply" /></button>)}</div>}
      </div>
      <div className="product-purchase">
        <p className="eyebrow text-accent-dim mb-4">{categoryName(product.categorySlug)}</p><h1>{product.title}</h1><div className="product-price-row"><p className="tabular" aria-live="polite">{formatPrice(variant.price)}</p><span className="text-xs text-text-secondary">{product.sku}</span></div>
        <p className="text-sm text-text-secondary leading-relaxed mb-6">{description.split(/(?<=\.)\s/)[0]}</p>
        {product.variants.length > 1 && <fieldset className="product-variants"><legend className="field-label">Choose an option</legend><div className="flex flex-wrap gap-2">{product.variants.map((item, index) => <button key={item.id} onClick={() => setSelectedVariantIdx(index)} disabled={!item.available} aria-pressed={selectedVariantIdx === index} className="variant-option">{item.title}{!item.available && ' · Sold out'}</button>)}</div></fieldset>}
        <div className="purchase-actions"><div className="quantity-control" role="group" aria-label="Quantity"><button onClick={() => setQuantity(value => Math.max(1, value - 1))} disabled={quantity === 1} aria-label="Decrease quantity"><Minus size={16} /></button><output aria-live="polite" aria-label="Selected quantity">{quantity}</output><button onClick={() => setQuantity(value => value + 1)} aria-label="Increase quantity"><Plus size={16} /></button></div><button onClick={handleAddToCart} disabled={!isAvailable} className="btn-brand"><ShoppingBag size={17} />{isAvailable ? 'Add to cart' : 'Sold out'}</button></div>
        <div className="purchase-notes"><Link href="/shipping"><Truck size={17} /><span>Free standard shipping at ${siteConfig.shipping.freeThreshold}<small>Contiguous US. See shipping details.</small></span><ArrowUpRight size={14} /></Link><Link href="/returns"><RotateCcw size={17} /><span>{siteConfig.returnsWindowDays}-day return window<small>Eligibility and conditions apply.</small></span><ArrowUpRight size={14} /></Link></div>
        <Link href="/contact" className="text-link mt-4">A question about fit? <ArrowRight size={15} /></Link>
      </div>
    </div>
    <section className="product-details-section"><div><h2 className="text-2xl font-semibold tracking-tight mb-5">In the details.</h2><p className="text-text-secondary leading-relaxed max-w-[65ch]">{description}</p></div><div><h2 className="text-2xl font-semibold tracking-tight mb-5">Specifications</h2><table className="spec-table"><caption className="sr-only">Product information for {product.title}</caption><tbody><tr><th scope="row">SKU</th><td>{product.sku}</td></tr><tr><th scope="row">Category</th><td>{categoryName(product.categorySlug)}</td></tr>{specs.map(([key, value]) => <tr key={key}><th scope="row">{key}</th><td>{value}</td></tr>)}<tr><th scope="row">Selected option</th><td>{variant.title}</td></tr></tbody></table><p className="field-help">Check the description and gallery for fit details. Contact us if a measurement you need is not listed.</p></div></section>
    {related.length > 0 && <section className="section-space"><div className="section-heading-row"><h2 className="section-title">Alongside your pick.</h2><Link href={`/shop?cat=${product.categorySlug}`} className="text-link">More in this category <ArrowRight size={16} /></Link></div><div className="catalog-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{related.map(item => <ProductCard key={item.id} product={item} />)}</div></section>}
  </div>;
}
