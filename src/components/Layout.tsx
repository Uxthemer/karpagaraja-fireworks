import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandName } from './BrandName';
import { SITE } from '../config/site.config';
import { useCatalog } from '../hooks';

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { categories } = useCatalog();
  const home = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reveal-on-scroll, same as the approved site.
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [pathname, children]);

  const anchor = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (!home) { e.preventDefault(); navigate(`/#${id}`); }
  };
  const catLink = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('kf-filter', { detail: id }));
    if (!home) navigate('/#products');
    else document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`nav${scrolled || !home ? ' scrolled' : ''}`} id="nav">
        <div className="nav-inner">
          <Link className="brand" to="/" aria-label="Karpagaraja Fireworks — home" onClick={() => window.scrollTo({ top: 0 })}>
            <span className="brand-logo"><img src={SITE.logo} alt="Winner logo" /></span>
            <span className="brand-text"><strong><BrandName /></strong><span>Fireworks · Elayirampannai</span></span>
          </Link>
          <nav className={`nav-links${open ? ' open' : ''}`} aria-label="Main navigation">
            <a href="#categories" onClick={anchor('categories')}>Categories</a>
            <a href="#products" onClick={anchor('products')}>Products</a>
            <a href="#about" onClick={anchor('about')}>About</a>
            <a href="#contact" onClick={anchor('contact')}>Contact</a>
            <a className="btn btn-primary btn-nav" href="#contact" onClick={anchor('contact')}>Get Price List</a>
          </nav>
          <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
                  onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </header>

      <main>{children}</main>

      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <Link className="brand" to="/">
                <span className="brand-logo"><img src={SITE.logo} alt="Winner logo" /></span>
                <span className="trademark-disc" style={{ width: 48, height: 48 }}><img src={SITE.trademark} alt="Winner trade mark" /></span>
                <span className="brand-text"><strong><BrandName /></strong><span>Fireworks · Elayirampannai</span></span>
              </Link>
              <p>Winner brand fireworks from Elayirampannai for Diwali, weddings, temple festivals and every night worth remembering.</p>
            </div>
            <div className="foot-links">
              <h4>Explore</h4>
              <a href="#categories" onClick={anchor('categories')}>Categories</a>
              <a href="#products" onClick={anchor('products')}>Product List</a>
              <a href="#about" onClick={anchor('about')}>About Us</a>
              <a href="#contact" onClick={anchor('contact')}>Contact &amp; Enquiry</a>
            </div>
            <div className="foot-links">
              <h4>Categories</h4>
              {categories.map(c => (
                <a key={c.id} href="#products" onClick={catLink(c.id)}>{c.name}</a>
              ))}
            </div>
          </div>
          <div className="foot-bottom">
            <span>© {new Date().getFullYear()} Karpagaraja Fireworks, Elayirampannai · Winner Brand. All rights reserved.</span>
            <span className="safe">Celebrate safely — follow local rules &amp; timings.</span>
          </div>
        </div>
        <div className="foot-giant" aria-hidden="true">KARPAGARAJA</div>
      </footer>
    </>
  );
}
