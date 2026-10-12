import { allProducts, categories, type Product } from '@/lib/data/products';

export function selectProducts(ids: string[]): Product[] {
  return ids.flatMap(id => {
    const product = allProducts.find(item => item.id === id);
    return product ? [product] : [];
  });
}

export function categoryName(slug: string) {
  return categories.find(category => category.slug === slug)?.name || 'Accessories';
}

export const featuredProducts = selectProducts([
  'out-front-mount', 'saddle-pack-2-5l', 'cycplus-a2pro-air-pump', 'viking-light-chain-lock-90',
]);

export const roadPicks = selectProducts(['airmach-mini-pump', 'top-tube-bag', 'silca-super-secret-chain-lube']);

export function catalogProducts(products: Product[]) {
  const order = [...featuredProducts, ...roadPicks].map(product => product.id);
  return [...products].sort((a, b) => {
    const first = order.indexOf(a.id);
    const second = order.indexOf(b.id);
    return (first < 0 ? order.length : first) - (second < 0 ? order.length : second);
  });
}
