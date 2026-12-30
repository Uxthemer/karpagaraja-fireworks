import { Link } from 'react-router-dom';
import { asset } from '../lib/asset';
import type { Category, Product } from '../data/catalog.config';

export function CategoryGrid({ categories, products }: { categories: Category[]; products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
      {categories.map(cat => {
        const items = products.filter(p => p.categoryId === cat.id);
        const cover = items[0];
        return (
          <Link key={cat.id} to={`/category/${cat.slug}`}
                className="group overflow-hidden rounded-2xl bg-white text-ink shadow transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex aspect-[16/10] items-center justify-center bg-cream p-3">
              {cover && <img src={asset(cover.image)} alt={cat.name} loading="lazy" className="max-h-full max-w-full object-contain transition group-hover:scale-105" />}
            </div>
            <div className="p-4">
              <h3 className="font-display text-lg font-bold">{cat.name}</h3>
              <p className="mt-1 hidden text-sm text-ink/65 sm:block">{cat.blurb}</p>
              <span className="mt-2 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-[#8a6100]">{items.length} varieties →</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
