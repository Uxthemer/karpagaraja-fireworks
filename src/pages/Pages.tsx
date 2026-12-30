import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { asset } from '../lib/asset';
import { useCatalog } from '../hooks';
import { Hero, CategoryGrid, ProductGrid, ProductCard, WhyWinner, About, HowToOrder, CelebrationCTA, Contact, SectionTitle } from '../components';
import { SITE } from '../config/site.config';

export function HomePage() {
  const { categories, products } = useCatalog();
  const [categoryId, setCategoryId] = useState('all');

  // Support /#products style deep links after navigation from other pages.
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (id && !id.startsWith('product/')) {
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 80);
      return () => clearTimeout(t);
    }
  }, [products.length]);

  return (
    <>
      <Hero />
      <section id="categories">
        <div className="wrap">
          <SectionTitle eyebrow="Categories" title={<>Pick your kind of <span className="grad">sparkle</span></>}>
            <p>Six families of Winner fireworks — from sky-filling aerial shows and thunderous garlands to gentle sparklers for the little ones. Tap a category to see its products.</p>
          </SectionTitle>
          <CategoryGrid categories={categories} onSelect={setCategoryId} />
        </div>
      </section>

      <section id="products">
        <div className="wrap">
          <SectionTitle eyebrow="Product List" title={<>The Winner <span className="grad">range</span></>}>
            <p>Real Winner packs from Karpagaraja Fireworks, Elayirampannai — {products.length || 87} varieties and growing. Tap any product to see its details, then send an enquiry for the latest price list.</p>
          </SectionTitle>
          <ProductGrid products={products} categories={categories} categoryId={categoryId} onCategoryChange={setCategoryId} />
          <p className="prod-note">Looking for something specific — a bigger sky show, a wedding package, or wholesale cartons? <a href="#contact" style={{ color: 'var(--coral)', fontWeight: 800 }}>Ask us →</a></p>
        </div>
      </section>

      <WhyWinner />
      <About />
      <HowToOrder />
      <CelebrationCTA />
      <Contact />
    </>
  );
}

export function ProductsPage() {
  const { categories, products } = useCatalog();
  return (
    <section id="products" style={{ paddingTop: 130 }}>
      <div className="wrap">
        <SectionTitle eyebrow="Product List" title={<>The Winner <span className="grad">range</span></>}>
          <p>Real Winner packs from Karpagaraja Fireworks, Elayirampannai — {products.length || 87} varieties and growing. Tap any product to see its details, then send an enquiry for the latest price list.</p>
        </SectionTitle>
        <ProductGrid products={products} categories={categories} />
        <p className="prod-note">Looking for something specific — a bigger sky show, a wedding package, or wholesale cartons? <Link to="/contact" style={{ color: 'var(--coral)', fontWeight: 800 }}>Ask us →</Link></p>
      </div>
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
    <section id="products" style={{ paddingTop: 130 }}>
      <div className="wrap">
        <SectionTitle eyebrow="Categories" title={category?.name ?? 'Loading…'}>
          {category && <p>{category.blurb}</p>}
        </SectionTitle>
        <ProductGrid products={items} categories={categories} showFilters={false} />
      </div>
    </section>
  );
}

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { categories, products, loading } = useCatalog();
  const product = products.find(p => p.id === id);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') navigate('/#products'); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [navigate]);

  if (!loading && !product) return <NotFound />;
  if (!product) return <section style={{ paddingTop: 160 }}><div className="wrap">Loading…</div></section>;

  const category = categories.find(c => c.id === product.categoryId);
  const idx = products.indexOf(product);
  const prev = products[(idx - 1 + products.length) % products.length];
  const next = products[(idx + 1) % products.length];
  const related = products.filter(p => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4);

  return (
    <div className="detail-page" style={{ paddingTop: 72 }}>
      <div className="detail-bar">
        <div className="detail-bar-inner">
          <button type="button" className="back-btn" onClick={() => navigate('/#products')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            All Products
          </button>
          <span className="brand-logo"><img src={SITE.logo} alt="Winner logo" /></span>
        </div>
      </div>
      <div className="detail-wrap">
        <p className="crumbs">Products &nbsp;›&nbsp; <b>{category?.name}</b> &nbsp;›&nbsp; {product.name}</p>
        <div className="detail-grid">
          <div className="detail-media">
            {product.badge && <span className="prod-badge">{product.badge}</span>}
            <span className="trademark-disc prod-trademark"><img src={SITE.trademark} alt="Winner trade mark" /></span>
            <img src={asset(product.image)} alt={product.alt || product.name} />
          </div>
          <div className="detail-info">
            <span className="prod-cat">{category?.name}</span>
            <h2>{product.name}</h2>
            <p className="detail-desc">{product.description} Enquire for the latest price, pack availability and bulk or wholesale rates.</p>
            <ul className="spec-list">
              <li><span>Brand</span><b>Winner</b></li>
              <li><span>Category</span><b>{category?.name}</b></li>
              <li><span>Series</span><b>{product.series}</b></li>
              <li><span>Pack</span><b>{product.pack}</b></li>
              <li><span>Price</span><b>On enquiry</b></li>
              <li><span>From</span><b>Karpagaraja Fireworks, Elayirampannai</b></li>
            </ul>
            <div className="detail-ctas">
              <button type="button" className="btn btn-primary"
                      onClick={() => navigate(`/contact?product=${encodeURIComponent(product.name)}`)}>Enquire for Price</button>
              <button type="button" className="btn" style={{ background: '#fff', border: '1.5px solid var(--line)' }}
                      onClick={() => {
                        window.dispatchEvent(new CustomEvent('kf-filter', { detail: product.categoryId }));
                        navigate('/#products');
                      }}>More in this Category</button>
            </div>
            <div className="detail-safety">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" /><path d="M12 9v4M12 17h.01" /></svg>
              <p><strong>Celebrate safely.</strong> Use only in open spaces, keep water nearby, never relight a failed cracker, and supervise children at all times. Follow the instructions on the pack and local rules.</p>
            </div>
          </div>
        </div>
        <div className="detail-nav">
          <button type="button" onClick={() => navigate(`/product/${prev.id}`)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            <span className="lbl">{prev.name}</span>
          </button>
          <button type="button" onClick={() => navigate(`/product/${next.id}`)}>
            <span className="lbl">{next.name}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
        {related.length > 0 && (
          <div className="related">
            <h3>More {category?.name}</h3>
            <div className="related-grid">
              {related.map((p, i) => <ProductCard key={p.id} product={p} categoryName={category?.name} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function AboutPage() {
  return <div style={{ paddingTop: 72 }}><About /><WhyWinner /></div>;
}

export function ContactPage() {
  return <div style={{ paddingTop: 72 }}><Contact /></div>;
}

export function NotFound() {
  return (
    <section style={{ paddingTop: 160, textAlign: 'center' }}>
      <div className="wrap">
        <div className="sec-head" style={{ margin: '0 auto 28px' }}>
          <span className="eyebrow">Not Found</span>
          <h2>That page fizzled out</h2>
          <p>Browse the Winner range instead.</p>
        </div>
        <Link to="/products" className="btn btn-primary">All Products</Link>
      </div>
    </section>
  );
}
