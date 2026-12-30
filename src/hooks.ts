import { useEffect, useState } from 'react';
import { catalogService } from './data/catalogService';
import type { Category, Product } from './data/catalog.config';

export function useCatalog() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let alive = true;
    Promise.all([catalogService.getCategories(), catalogService.getProducts()]).then(([c, p]) => {
      if (alive) { setCategories(c); setProducts(p); setLoading(false); }
    });
    return () => { alive = false; };
  }, []);
  return { categories, products, loading };
}
