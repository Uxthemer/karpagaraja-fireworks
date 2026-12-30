import { Link, useParams } from 'react-router-dom';
import { asset } from '../lib/asset';
import { useCatalog } from '../hooks';
import { Hero, CategoryGrid, ProductGrid, ProductCard, WhyWinner, About, Safety, HowToOrder, CelebrationCTA, Contact, SectionTitle } from '../components';
import { SITE } from '../config/site.config';

export function HomePage() {
  const { categories, products } = useCatalog();
  return (
    <>
      <Hero />
      <section id="categories" className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle eyebrow="Categories" title="Explore the Winner Range" />
        <CategoryGrid categories={categories} products={products} />
      </section>
      <section id="products" className="mx-auto max-w-6xl px-4 pb-16">
        <SectionTitle eyebrow="Products" title="All 87 Varieties" />
        <ProductGrid products={products} categories={categories} />
      </section>
      <WhyWinner />
      <About />
      <HowToOrder />
      <Safety />
      <CelebrationCTA />
      <Contact />
    </>
  );
}

export function ProductsPage() {
  const { categories, products } = useCatalog();
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-28">
      <SectionTitle eyebrow="Catalogue" title="All Products" />
      <ProductGrid products={products} categories={categories} />
    </section>
  );
}

export function CategoryPage() {
  const { slug } = useParams();
  const { categories, products, loading } = useCatalog();
  const category = categories.find(c => c.slug === slug);
  if (!loading && !category) return <NotFound />;
  const items = products.filter(p => p.categoryId === category?.id);
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-28">
      <p className="mb-4 text-sm text-cream/70"><Link className="hover:text-gold" to="/">Home</Link> / <Link className="hover:text-gold" to="/products">Products</Link> / {category?.name}</p>
      <SectionTitle eyebrow="Category" title={category?.name ?? 'Loading…'} />
      {category && <p className="mx-auto -mt-4 mb-8 max-w-xl text-center text-cream/80">{category.blurb}</p>}
      <ProductGrid products={items} categories={categories} showFilters={false} />
    </section>
  );
}

export function ProductDetailsPage() {
  const { id } = useParams();
  const { categories, products, loading } = useCatalog();
  const product = products.find(p => p.id === id);
  if (!loading && !product) return <NotFound />;
  if (!product) return <section className="px-4 pb-16 pt-32 text-center">Loading…</section>;
  const category = categories.find(c => c.id === product.categoryId);
  const siblings = products.filter(p => p.categoryId === product.categoryId);
  const idx = siblings.findIndex(p => p.id === product.id);
  const prev = siblings[(idx - 1 + siblings.length) % siblings.length];
  const next = siblings[(idx + 1) % siblings.length];
  const related = siblings.filter(p => p.id !== product.id).slice(0, 4);
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-28">
      <p className="mb-6 text-sm text-cream/70">
        <Link className="hover:text-gold" to="/">Home</Link> / <Link className="hover:text-gold" to="/products">Products</Link>
        {category && <> / <Link className="hover:text-gold" to={`/category/${category.slug}`}>{category.name}</Link></>} / {product.name}
      </p>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative flex aspect-[4/3] items-center justify-center rounded-3xl bg-gradient-to-b from-cream to-white p-6 shadow-xl">
          <img src={asset(product.image)} alt={product.name} className="max-h-full max-w-full object-contain" />
          <img src={SITE.trademark} alt="Winner trade mark" className="absolute right-4 top-4 h-14 w-14 rounded-full bg-white p-0.5 shadow" />
        </div>
        <div>
          {product.series && <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">{product.series}</p>}
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{product.name}</h1>
          <dl className="mt-6 space-y-3 text-cream/90">
            <div className="flex gap-3"><dt className="w-28 font-semibold text-gold">Category</dt><dd>{category?.name}</dd></div>
            {product.pack && <div className="flex gap-3"><dt className="w-28 font-semibold text-gold">Pack</dt><dd>{product.pack}</dd></div>}
            <div className="flex gap-3"><dt className="w-28 font-semibold text-gold">Brand</dt><dd>Winner — Karpagaraja Fireworks, {SITE.location}</dd></div>
            <div className="flex gap-3"><dt className="w-28 font-semibold text-gold">Price</dt><dd>{product.priceLabel}</dd></div>
          </dl>
          <p className="mt-6 text-cream/85">{product.description}</p>
          <p className="mt-4 rounded-2xl border border-gold/30 bg-gold/10 p-4 text-sm text-cream/90">⚠ {product.safetyNote}</p>
          <Link to={`/contact?product=${encodeURIComponent(product.name)}`}
                className="mt-6 inline-block rounded-full bg-gold px-8 py-3 font-display font-bold text-ink transition hover:scale-105">
            Enquire About This Product
          </Link>
          <div className="mt-8 flex justify-between text-sm">
            <Link className="hover:text-gold" to={`/product/${prev.id}`}>← {prev.name}</Link>
            <Link className="text-right hover:text-gold" to={`/product/${next.id}`}>{next.name} →</Link>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="mt-16">
          <SectionTitle eyebrow="More Like This" title="Related Products" />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </section>
  );
}

export function AboutPage() {
  return <div className="pt-16"><About /><WhyWinner /><Safety /></div>;
}

export function ContactPage() {
  return <div className="pt-16"><Contact /></div>;
}

export function NotFound() {
  return (
    <section className="px-4 pb-24 pt-36 text-center">
      <h1 className="font-display text-4xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-cream/80">That page fizzled out. Browse the catalogue instead.</p>
      <Link to="/products" className="mt-6 inline-block rounded-full bg-gold px-7 py-3 font-display font-bold text-ink">All Products</Link>
    </section>
  );
}
