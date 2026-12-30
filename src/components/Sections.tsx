import { Link } from 'react-router-dom';
import { BrandName } from './BrandName';
import { SITE } from '../config/site.config';

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{title}</h2>
    </div>
  );
}

export function WhyWinner() {
  const items = [
    ['Winner Brand', 'Every pack carries the Winner logo and trade mark seal from Karpagaraja Fireworks, Elayirampannai.'],
    ['87 Varieties', 'Aerial shots, fountains, fancy items, sparklers, sound crackers and gift boxes in one catalogue.'],
    ['For Every Celebration', 'Diwali, weddings, temple festivals, New Year and grand openings.'],
    ['Price on Enquiry', 'Share your list and quantity — we reply with the best price for your celebration.'],
  ];
  return (
    <section id="why" className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle eyebrow="Why Winner" title="Celebrate the Winner Way" />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {items.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-white/10 p-5 backdrop-blur transition hover:bg-white/15">
            <h3 className="font-display text-lg font-bold text-gold">{t}</h3>
            <p className="mt-2 text-sm text-cream/85">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="bg-plum/60 py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <img src={SITE.aboutPoster} alt="Jagajalan 2027 — Karpagaraja Fireworks" loading="lazy"
             className="mx-auto w-full max-w-md rounded-3xl shadow-2xl" />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">About Us</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            <BrandName /> <span className="text-cream">Fireworks</span>
          </h2>
          <p className="mt-4 text-cream/85">
            From {SITE.location}, Karpagaraja Fireworks brings you the Winner range — aerial shots,
            fountains, fancy items, sparklers, sound crackers and gift boxes for Diwali and every
            celebration through the year.
          </p>
          <p className="mt-3 text-cream/85">
            Browse the catalogue, note the varieties you like, and send an enquiry with your quantity.
            Prices are shared on enquiry.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <img src={SITE.trademark} alt="Winner trade mark" className="h-16 w-16 rounded-full bg-white p-1" />
            <img src={SITE.logo} alt="Winner logo" className="h-14 rounded-xl bg-white px-3 py-2" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Safety() {
  const tips = [
    'Use fireworks outdoors only, on a hard and open surface.',
    'Keep a bucket of water or sand nearby. Never hold lit fireworks in hand.',
    'Children must be supervised by adults at all times.',
    'Never relight a failed piece — wait, then soak it in water.',
    'Keep away from face, clothes, animals and flammable material.',
    'Store in a cool, dry place away from heat and children.',
  ];
  return (
    <section id="safety" className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle eyebrow="Safety First" title="Celebrate Safely" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tips.map(t => (
          <li key={t} className="rounded-2xl border border-gold/30 bg-gold/10 p-5 text-sm text-cream/90">⚠ {t}</li>
        ))}
      </ul>
    </section>
  );
}

export function HowToOrder() {
  const steps = [
    ['Browse', 'Explore categories and open any product to see pack details.'],
    ['Enquire', 'Send your list and quantity using the enquiry form or WhatsApp.'],
    ['Confirm', 'We confirm availability and price for your order.'],
    ['Celebrate', 'Collect your Winner fireworks and light up the celebration.'],
  ];
  return (
    <section id="order" className="bg-plum/60 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="How to Order" title="Four Easy Steps" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <div key={t} className="rounded-2xl bg-white p-5 text-ink shadow">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display font-extrabold">{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-bold">{t}</h3>
              <p className="mt-1 text-sm text-ink/70">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CelebrationCTA() {
  return (
    <section className="relative overflow-hidden">
      <img src={SITE.celebrationPoster} alt="Happy Diwali — Festival of Light" loading="lazy"
           className="absolute inset-0 h-full w-full object-cover object-top opacity-40" />
      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center">
        <h2 className="font-display text-4xl font-extrabold drop-shadow sm:text-5xl">Happy Diwali — Festival of Light</h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/90">Make this celebration brighter with Winner fireworks from Karpagaraja Fireworks, {SITE.location}.</p>
        <Link to="/products" className="mt-8 inline-block rounded-full bg-gold px-8 py-3 font-display font-bold text-ink shadow-lg transition hover:scale-105">
          Shop the Catalogue
        </Link>
      </div>
    </section>
  );
}
