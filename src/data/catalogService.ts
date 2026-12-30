import { CATEGORIES, PRODUCTS, type Category, type Product } from './catalog.config';

/**
 * Data-access adapter. Components/pages only talk to this interface, never to
 * the config file directly — so when integrating with the existing e-commerce
 * app, implement `CatalogService` against its API (products / stock / prices)
 * and swap `catalogService` below. No component changes needed.
 *
 * Example future implementation:
 *   const apiCatalogService: CatalogService = {
 *     getCategories: () => fetch('/api/categories').then(r => r.json()),
 *     getProducts:   () => fetch('/api/products?brand=winner').then(r => r.json()),
 *     ...
 *   };
 */
export interface CatalogService {
  getCategories(): Promise<Category[]>;
  getProducts(): Promise<Product[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategory(categoryId: string): Promise<Product[]>;
}

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

export const localCatalogService: CatalogService = {
  async getCategories() { return [...CATEGORIES].sort(byOrder); },
  async getProducts() {
    const catOrder = new Map(CATEGORIES.map(c => [c.id, c.order]));
    return [...PRODUCTS].sort((a, b) =>
      ((catOrder.get(a.categoryId) ?? 99) - (catOrder.get(b.categoryId) ?? 99)) || (a.order - b.order));
  },
  async getCategoryBySlug(slug) { return CATEGORIES.find(c => c.slug === slug); },
  async getProductById(id) { return PRODUCTS.find(p => p.id === id); },
  async getProductsByCategory(categoryId) {
    return PRODUCTS.filter(p => p.categoryId === categoryId).sort(byOrder);
  },
};

/** Swap this export for an API-backed implementation during integration. */
export const catalogService: CatalogService = localCatalogService;
