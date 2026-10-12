import { NextRequest, NextResponse } from 'next/server';
import { allProducts } from '@/lib/data/products';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const category = searchParams.get('category');
    const sort = searchParams.get('sort');
    const limit = parseInt(searchParams.get('limit') || '0');
    const q = searchParams.get('q');

    let products = [...allProducts];

    if (id) {
      const product = products.find(p => p.id === id);
      return product
        ? NextResponse.json(product)
        : NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    if (category) {
      products = products.filter(p => p.categorySlug === category);
    }

    if (q) {
      const lower = q.toLowerCase();
      products = products.filter(p =>
        p.title.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower) ||
        p.material.toLowerCase().includes(lower)
      );
    }

    switch (sort) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
    }

    if (limit > 0) {
      products = products.slice(0, limit);
    }

    return NextResponse.json(products);
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
