'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';
import type { Product } from '@/lib/data/products';
import { useCartStore } from '@/lib/store/cart';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/lib/format';
import { categoryName } from '@/lib/catalog';
import { supportedSpecs } from '@/lib/product-presentation';

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();
  const { addItem } = useCartStore();
  const { notify } = useToast();
  const variant = product.variants.find(item => item.available) || product.variants[0];
  const isAvailable = variant?.available !== false;
  const multipleOptions = product.variants.length > 1;
  const specs = supportedSpecs(product);
  const displayImage = hovered && product.images.length > 1 ? product.images[1] : product.images[0];
  const handleQuickAdd = () => {
    if (!isAvailable) return;
    addItem({ productId: product.id, title: product.title, price: variant.price, image: product.images[0], variantId: variant.id, variantTitle: variant.title, categorySlug: product.categorySlug });
    notify(`${product.title} added to cart`);
  };

  return (
    <motion.article className="card-brand product-card h-full flex flex-col" whileHover={reduce ? undefined : { y: -3 }} transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}>
      <Link href={`/product/${product.id}`} className="product-card-image" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        {!imgLoaded && <div className="absolute inset-0 z-0 skeleton-shimmer" aria-hidden="true" />}
        <div className="wheel-frame z-10"><Image src={displayImage} alt={product.title} fill priority={priority} sizes="(max-width: 389px) 90vw, (max-width: 767px) 45vw, (max-width: 1023px) 45vw, 30vw" onLoad={() => setImgLoaded(true)} onError={() => setImgLoaded(true)} className="object-contain mix-blend-multiply" /></div>
        <span className="wheel-spoke" aria-hidden="true" />
        <span className="product-sku">{product.sku}</span>
        {!isAvailable && <span className="product-availability">Sold Out</span>}
      </Link>
      <div className="product-card-body flex flex-col flex-1">
        <p className="product-category">{categoryName(product.categorySlug)}</p>
        <h3><Link href={`/product/${product.id}`}>{product.title}</Link></h3>
        <p className="product-card-detail">{multipleOptions ? `${product.variants.length} options` : specs[0]?.[1] || 'View product details'}</p>
        <div className="product-card-bottom mt-auto"><span className="product-price tabular">{formatPrice(product.price)}</span>{isAvailable && (multipleOptions ? <Link href={`/product/${product.id}`} className="icon-button" aria-label={`Choose options for ${product.title}`}><ArrowUpRight size={18} /></Link> : <button onClick={handleQuickAdd} className="icon-button" aria-label={`Quick add ${product.title} to cart`}><Plus size={18} /></button>)}</div>
      </div>
    </motion.article>
  );
}
