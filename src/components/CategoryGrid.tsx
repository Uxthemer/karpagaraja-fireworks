import { asset } from '../lib/asset';
import type { Category } from '../data/catalog.config';

const CARDS: Record<string, { img: string; alt: string; count: string; pack?: boolean }> = {
  aerial: { img: '/covers/aerial.webp', alt: 'Aerial fireworks bursting in gold, teal and red over a festival skyline', count: 'Sky Shots & Rockets' },
  fountains: { img: '/covers/fountains.webp', alt: 'Colourful flower-pot fountains spraying golden sparks into the night', count: 'Flower Pots' },
  'sparklers-kids': { img: '/covers/sparklers.webp', alt: 'Hands holding sparklers drawing a glowing heart and diya in the night air', count: 'Kids & Family' },
  fancy: { img: '/products/kinder-pop-multi-colour-6-in-1.webp', alt: 'Winner Kinder Pop Multi Colour 6in1 pack', count: 'Chota Fancy & More', pack: true },
  'sound-crackers': { img: '/products/1000-riders-non-stop.webp', alt: 'Winner 1000 Riders Non Stop garland pack', count: 'Garlands & Lar', pack: true },
  'gift-boxes': { img: '/covers/gift.webp', alt: 'A festive gift box overflowing with rockets, fountains and colourful cracker packs', count: 'Ready to Gift' },
};
// Card display order on the approved site.
const DISPLAY_ORDER = ['aerial', 'fountains', 'sparklers-kids', 'fancy', 'sound-crackers', 'gift-boxes'];
const DELAYS = ['', ' rd1', ' rd2', '', ' rd1', ' rd3'];

export function CategoryGrid({ categories, onSelect }: { categories: Category[]; onSelect?: (id: string) => void }) {
  const ordered = DISPLAY_ORDER.map(id => categories.find(c => c.id === id)).filter(Boolean) as Category[];
  const list = ordered.length ? ordered : categories;
  return (
    <div className="cat-grid">
      {list.map((cat, i) => {
        const card = CARDS[cat.id];
        return (
          <button key={cat.id} type="button" className={`cat-card${card?.pack ? ' pack' : ''} reveal${DELAYS[i] ?? ''}`}
                  onClick={() => {
                    if (onSelect) onSelect(cat.id);
                    else window.dispatchEvent(new CustomEvent('kf-filter', { detail: cat.id }));
                    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                  }}>
            {card && <img src={asset(card.img)} alt={card.alt} />}
            <span className="cat-body">
              <span className="cat-count">{card?.count}</span>
              <h3>{cat.name}</h3>
              <p>{cat.blurb}</p>
              <span className="cat-link">View products <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
