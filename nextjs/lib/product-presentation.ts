import type { Product } from '@/lib/data/products';

/** Ingested material/spec fields were inferred. Only surface claims backed by source copy. */
export function supportedSpecs(product: Product): [string, string][] {
  const description = product.description.toLowerCase();
  return Object.entries(product.specs).filter(([, value]) => {
    if (/^(universal|standard|none|bike tool|bike bag)$/i.test(value)) return false;
    return description.includes(value.toLowerCase());
  });
}

export function productDescription(product: Product) {
  if (/Premium cycling .* from Chainline Supply\./.test(product.description)) {
    return 'Browse the product gallery and available options. Contact us with the product name and your bike details if you need help checking compatibility.';
  }
  if (!product.description.endsWith('...')) return product.description;
  const text = product.description.slice(0, -3);
  const sentence = text.lastIndexOf('. ');
  return sentence > 60 ? text.slice(0, sentence + 1) : text.slice(0, text.lastIndexOf(' ')) + '…';
}
