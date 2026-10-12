import { NextRequest, NextResponse } from 'next/server';
import { allProducts } from '@/lib/data/products';

export async function GET(request: NextRequest) {
  try {
    const q = new URL(request.url).searchParams.get('q') || '';
    const category = new URL(request.url).searchParams.get('category');

    const lower = q.toLowerCase();
    let results = allProducts.filter(p =>
      p.title.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower) ||
      p.material.toLowerCase().includes(lower) ||
      p.sku.toLowerCase().includes(lower)
    );

    if (category) {
      results = results.filter(p => p.categorySlug === category);
    }

    return NextResponse.json({ results, count: results.length, query: q });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
