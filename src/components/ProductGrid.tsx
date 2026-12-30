import { useEffect, useMemo, useState } from 'react';
import type { Category, Product } from '../data/catalog.config';
import { ProductCard } from './ProductCard';

const PAGE_SIZE = 24;

interface Props {
  products: Product[];
  categories: Category[];
  initialCategoryId?: string;
  showFilters?: boolean;
  categoryId?: string;
  onCategoryChange?: (id: string) => void;
}

export function ProductGrid({ products, categories, initialCategoryId = 'all', showFilters = true, categoryId: controlled, onCategoryChange }: Props) {
  const [query, setQuery] = useState('');
  const [internalCat, setInternalCat] = useState(initialCategoryId);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const categoryId = controlled ?? internalCat;
  const setCategoryId = (id: string) => { setInternalCat(id); onCategoryChange?.(id); setVisibleCount(PAGE_SIZE); };

  useEffect(() => {
    const onFilter = (e: Event) => setCategoryId((e as CustomEvent<string>).detail);
    window.addEventListener('kf-filter', onFilter);
    return () => window.removeEventListener('kf-filter', onFilter);
  }, []);

  const catName = (id: string) => categories.find(c => c.id === id)?.name ?? '';
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(p =>
      (categoryId === 'all' || p.categoryId === categoryId) &&
      (!q || `${p.name} ${p.series ?? ''} ${p.description} ${catName(p.categoryId)}`.toLowerCase().includes(q)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, categories, categoryId, query]);

  const remaining = list.length - visibleCount;
  return (
    <div>
      {showFilters && (
        <div className="filter-bar reveal">
          <div className="filters" role="group" aria-label="Filter products by category">
            {[{ id: 'all', filterLabel: 'All Products' }, ...categories].map(c => (
              <button key={c.id} type="button" aria-pressed={categoryId === c.id}
                      className={`filter-btn${categoryId === c.id ? ' active' : ''}`}
                      onClick={() => setCategoryId(c.id)}>{c.filterLabel}</button>
            ))}
          </div>
          <div className="search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            <input type="search" placeholder="Search products…" aria-label="Search products"
                   value={query} onChange={e => { setQuery(e.target.value); setVisibleCount(PAGE_SIZE); }} />
          </div>
        </div>
      )}
      {list.length === 0 ? (
        <div className="prod-grid">
          <div className="empty">No products match your search. Try a different word — or ask us, we may still have it!</div>
        </div>
      ) : (
        <div className="prod-grid">
          {list.slice(0, visibleCount).map((p, i) => (
            <ProductCard key={p.id} product={p} categoryName={catName(p.categoryId)} index={i} />
          ))}
        </div>
      )}
      {remaining > 0 && (
        <div style={{ textAlign: 'center', marginTop: 30 }}>
          <button type="button" className="btn" style={{ background: '#fff', border: '1.5px solid var(--line)' }}
                  onClick={() => setVisibleCount(v => v + PAGE_SIZE)}>
            Show More Products ({remaining} more)
          </button>
        </div>
      )}
    </div>
  );
}
