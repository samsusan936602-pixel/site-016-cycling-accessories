import { NextResponse } from 'next/server';
import { allProducts, categories } from '@/lib/data/products';

export async function GET() {
  try {
    const cats = categories.map(cat => ({
      ...cat,
      productCount: allProducts.filter(p => p.categorySlug === cat.slug).length,
    }));
    return NextResponse.json(cats);
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
