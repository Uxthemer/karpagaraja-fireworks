import { Link } from 'react-router-dom';
import { asset } from '../lib/asset';
import type { Product } from '../data/catalog.config';

/** Uniform aspect-ratio frame, pack centred and undistorted (object-fit: contain) on all screens. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white text-ink shadow transition hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/product/${product.id}`} className="block">
        <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-b from-cream to-white p-3">
          <img src={asset(product.image)} alt={product.name} loading="lazy"
               className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105" />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        {product.series && <span className="text-[11px] font-semibold uppercase tracking-wider text-plum/60">{product.series}</span>}
        <Link to={`/product/${product.id}`} className="font-display font-bold leading-snug hover:text-plum">{product.name}</Link>
        {product.pack && <span className="text-xs text-ink/60">{product.pack}</span>}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xs font-semibold text-gold [text-shadow:0_0_0_#b57e00]">{product.priceLabel}</span>
          <Link to={`/contact?product=${encodeURIComponent(product.name)}`}
                className="rounded-full bg-plum px-3 py-1.5 text-xs font-bold text-white transition hover:bg-ink">Enquire</Link>
        </div>
      </div>
    </article>
  );
}
