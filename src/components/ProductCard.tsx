import { Link, useNavigate } from 'react-router-dom';
import { asset } from '../lib/asset';
import { SITE } from '../config/site.config';
import type { Product } from '../data/catalog.config';

export function startEnquiry(name: string, navigate: (to: string) => void, onHome: boolean) {
  if (onHome) {
    window.dispatchEvent(new CustomEvent('kf-enquire', { detail: name }));
  } else {
    navigate(`/contact?product=${encodeURIComponent(name)}`);
  }
}

export function ProductCard({ product, categoryName, index = 0 }: { product: Product; categoryName?: string; index?: number }) {
  const navigate = useNavigate();
  const onHome = window.location.pathname === '/' || window.location.pathname.endsWith('/karpagaraja-fireworks/');
  return (
    <article className="prod-card" style={{ animationDelay: `${(index % 24) * 0.05}s` }}>
      <div className="prod-top photo">
        {product.badge && <span className="prod-badge">{product.badge}</span>}
        <span className="trademark-disc prod-trademark"><img src={SITE.trademark} alt="Winner trade mark" /></span>
        <img src={asset(product.image)} alt={product.alt || product.name} loading="lazy" />
      </div>
      <div className="prod-body">
        <span className="prod-cat">{categoryName}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <span className="view-details">View details <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
        <div className="prod-foot">
          <span className="pack">{product.pack}<small>Price on enquiry</small></span>
          <button type="button" className="enquire-btn"
                  onClick={() => startEnquiry(product.name, navigate, onHome)}>Enquire</button>
        </div>
      </div>
      <Link className="card-link" to={`/product/${product.id}`} aria-label={`View details of ${product.name}`} />
    </article>
  );
}
