import { notFound, redirect } from 'next/navigation';
import { allProducts } from '@/lib/data/products';
import { ProductDetailClient } from './ProductDetailClient';

export function generateStaticParams() {
  return allProducts.map(p => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(p => {
    const product = allProducts.find(prod => prod.id === p.id);
    if (!product) return { title: 'Product Not Found' };
    return {
      title: `${product.title} —Chainline Supply`,
      description: product.description.slice(0, 160),
      alternates: { canonical: `/product/${product.id}` },
      openGraph: {
        title: `${product.title} — Chainline Supply`,
        description: product.description.slice(0, 160),
        type: 'website',
        url: `/product/${product.id}`,
        images: ['/og.png'],
      },
    };
  });
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = allProducts.find(p => p.id === id);
  if (!product) redirect('/404');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    image: `https://chainlinesupply.com${product.images[0]}`,
    description: product.description.slice(0, 300),
    sku: product.sku,
    brand: { '@type': 'Brand', name: 'Chainline Supply' },
    category: product.categorySlug,
    offers: {
      '@type': 'Offer',
      url: `https://chainlinesupply.com/product/${product.id}`,
      priceCurrency: 'USD',
      price: product.price,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetailClient product={product} />
    </>
  );
}
