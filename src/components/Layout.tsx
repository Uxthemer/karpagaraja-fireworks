import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BrandName } from './BrandName';
import { SITE } from '../config/site.config';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
          <Link to="/" className="flex items-center gap-3">
            <span className="rounded-xl bg-white px-2 py-1"><img src={SITE.logo} alt="Winner" className="h-9" /></span>
            <span className="leading-tight">
              <BrandName className="text-lg sm:text-xl" />
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-cream/75">Fireworks, {SITE.location}</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {NAV.map(n => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `font-semibold transition hover:text-gold ${isActive ? 'text-gold' : 'text-cream'}`}>{n.label}</NavLink>
            ))}
            <Link to="/contact" className="rounded-full bg-gold px-5 py-2 font-display font-bold text-ink">Enquire</Link>
          </nav>
          <button className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-2xl md:hidden"
                  aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        </div>
        {open && (
          <nav className="border-t border-white/10 bg-ink px-4 py-3 md:hidden">
            {NAV.map(n => (
              <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)}
                       className="block rounded-lg px-3 py-3 font-semibold text-cream hover:bg-white/10">{n.label}</NavLink>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="inline-block rounded-xl bg-white px-2 py-1"><img src={SITE.logo} alt="Winner" className="h-10" /></span>
            <p className="mt-3"><BrandName className="text-lg" /></p>
            <p className="text-sm text-cream/75">Fireworks, {SITE.location}</p>
          </div>
          <div>
            <h4 className="font-display font-bold text-gold">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV.map(n => <li key={n.to}><Link className="hover:text-gold" to={n.to}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-gold">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-cream/85">
              <li>{SITE.address}</li><li>{SITE.phone}</li><li>{SITE.whatsapp}</li>
            </ul>
          </div>
          <div className="flex items-start gap-3">
            <img src={SITE.trademark} alt="Winner trade mark" className="h-16 w-16 rounded-full bg-white p-1" />
            <p className="text-sm text-cream/75">Winner trade mark. Celebrate safely — adult supervision always.</p>
          </div>
        </div>
        <p className="border-t border-white/10 py-4 text-center text-xs text-cream/60">
          © {new Date().getFullYear()} Karpagaraja Fireworks, {SITE.location} · Winner Brand · Price on enquiry
        </p>
      </footer>
    </div>
  );
}
