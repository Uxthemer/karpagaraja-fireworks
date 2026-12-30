import { useMemo, useState } from 'react';
import type { Category, Product } from '../data/catalog.config';
import { ProductCard } from './ProductCard';

interface Props { products: Product[]; categories: Category[]; initialCategoryId?: string; showFilters?: boolean; }

export function ProductGrid({ products, categories, initialCategoryId = 'all', showFilters = true }: Props) {
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const visible = useMemo(() => products.filter(p =>
    (categoryId === 'all' || p.categoryId === categoryId) &&
    p.name.toLowerCase().includes(query.trim().toLowerCase())), [products, categoryId, query]);

  return (
    <div>
      {showFilters && (
        <div className="mb-6 flex flex-col gap-3">
          <input value={query} onChange={e => setQuery(e.target.value)} type="search"
                 placeholder="Search products… e.g. Peacock, Lar, Sparklers"
                 className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-base text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-gold" />
          <div className="flex flex-wrap gap-2">
            {[{ id: 'all', name: 'All Products' }, ...categories].map(c => (
              <button key={c.id} onClick={() => setCategoryId(c.id)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${categoryId === c.id ? 'bg-gold text-ink' : 'bg-white/10 text-cream hover:bg-white/20'}`}>
                {c.name}
              </button>
            ))}
          </div>
        </div>
      )}
      <p className="mb-4 text-sm text-cream/70">{visible.length} {visible.length === 1 ? 'variety' : 'varieties'}</p>
      {visible.length === 0
        ? <p className="rounded-2xl bg-white/10 p-8 text-center">No products match your search. Try another name or category.</p>
        : <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map(p => <ProductCard key={p.id} product={p} />)}
          </div>}
    </div>
  );
}
