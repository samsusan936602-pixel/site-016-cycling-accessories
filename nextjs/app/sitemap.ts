import type { MetadataRoute } from 'next';
import { allProducts } from '@/lib/data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://chainlinesupply.com';
  const staticRoutes = [
    '', '/shop', '/about', '/contact', '/faq',
    '/cart', '/checkout', '/search', '/login', '/register', '/account',
    '/terms', '/privacy', '/shipping', '/returns', '/refund', '/warranty',
    '/accessibility', '/cookie-policy', '/prop65',
  ].map(r => ({ url: `${base}${r}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: r === '' ? 1 : 0.7 }));

  const productRoutes = allProducts.map(p => ({
    url: `${base}/product/${p.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
