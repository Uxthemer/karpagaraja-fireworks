import type { ReactNode } from 'react';
import { SITE } from '../config/site.config';

export function SectionTitle({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="sec-head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

const WHY = [
  { t: 'Bright, true colours', d: 'Rich golds, deep reds and vivid greens that hold their colour from first spark to final burst.',
    bg: 'linear-gradient(140deg,var(--gold2),var(--coral))',
    icon: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" /></> },
  { t: 'Quality checked', d: 'Packs are inspected before dispatch, so what you light is what you expected — no damp surprises.',
    bg: 'linear-gradient(140deg,var(--pink),#8b2fc9)',
    icon: <><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /><path d="M9 11.5l2 2 4-4.5" /></> },
  { t: 'Bulk & wholesale', d: 'Shops, events and corporate gifting — carton pricing and custom assortments for larger orders.',
    bg: 'linear-gradient(140deg,var(--teal),#0e7fd8)',
    icon: <><path d="M21 8l-9-5-9 5v8l9 5 9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></> },
  { t: 'For every age', d: "Gentle kids' specials to grand finale sky shows — something for grandparents and grandchildren alike.",
    bg: 'linear-gradient(140deg,#ff8a00,#e91e7f)',
    icon: <><path d="M17 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" /><circle cx="9.5" cy="7.5" r="3.5" /><path d="M22 21v-2a4 4 0 00-3-3.87M15.5 4.13a3.5 3.5 0 010 6.75" /></> },
];

export function WhyWinner() {
  return (
    <section className="why">
      <div className="wrap">
        <SectionTitle eyebrow="Why Winner" title={<>Made to shine.<br />Checked to be safe.</>}>
          <p>Every celebration deserves fireworks that perform exactly as promised — bright, reliable and handled with care from our shelf to your sky.</p>
        </SectionTitle>
        <div className="why-grid">
          {WHY.map((w, i) => (
            <div key={w.t} className={`why-card reveal${i ? ` rd${i}` : ''}`}>
              <div className="why-icon" style={{ background: w.bg }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{w.icon}</svg>
              </div>
              <h3>{w.t}</h3>
              <p>{w.d}</p>
            </div>
          ))}
        </div>
        <div className="safety reveal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" /><path d="M12 9v4M12 17h.01" /></svg>
          <div>
            <strong>Celebrate safely, always.</strong>
            <p>Light fireworks only in open spaces, keep a bucket of water nearby, never relight a failed cracker, and supervise children at all times. Follow local rules and permitted timings in your area.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Safety() { return null; }

export function About() {
  const checks = [
    'Retail, bulk and wholesale enquiries welcome',
    'Custom gift boxes for festivals and corporate gifting',
    'Honest guidance on quantities for your event size',
    'Safety instructions shared with every order',
  ];
  return (
    <section id="about">
      <div className="wrap about-grid">
        <div className="about-img reveal">
          <img className="poster" src={SITE.aboutPoster}
               alt="Jagajalan 2027 poster — Jasik Mantra, Winner trade mark, Karpagaraja Fireworks, Elayirampannai, with Lord Ganesh" />
        </div>
        <div className="about-copy reveal rd1">
          <span className="eyebrow">About Us</span>
          <h2>The name behind the <span className="grad">Winner</span> sparkle</h2>
          <p>Karpagaraja Fireworks, Elayirampannai, is built on a simple belief: a festival is remembered by its brightest moments. Under our Winner brand, we bring together the fireworks families ask for year after year — dependable flower pots, joyful sparklers, thunderous garlands and sky shots that make the whole street look up.</p>
          <p>Whether it is a single family pack for Diwali night, gift boxes for your team, or a full sky show for a wedding, we help you choose the right mix for your budget and your celebration.</p>
          <ul className="check-list">
            {checks.map(c => (
              <li key={c}><span className="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>{c}</li>
            ))}
          </ul>
          <a className="btn btn-primary" href="#contact">Talk to Us</a>
        </div>
      </div>
    </section>
  );
}

export function HowToOrder() {
  const steps = [
    ['01', 'Browse & shortlist', 'Explore the categories and product list above. Note the items you love — or tell us your budget and occasion.'],
    ['02', 'Send an enquiry', 'Fill the enquiry form below with your list. We will respond with the latest price list and availability.'],
    ['03', 'Confirm & celebrate', 'Confirm your order, collect or arrange delivery as agreed — then light up the night, safely.'],
  ];
  return (
    <section className="steps">
      <div className="wrap">
        <SectionTitle eyebrow="How to Order" title={<>Three steps to a <span className="grad">brighter night</span></>} />
        <div className="step-grid">
          {steps.map(([n, t, d], i) => (
            <div key={n} className={`step-card reveal${i ? ` rd${i}` : ''}`}>
              <div className="step-num">{n}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CelebrationCTA() {
  return (
    <div className="cta">
      <div className="wrap">
        <div className="cta-box reveal">
          <img src={SITE.celebrationPoster} alt="" aria-hidden="true" style={{ objectPosition: 'center 62%' }} />
          <h2>Planning a wedding, festival or office celebration?</h2>
          <p>Tell us the occasion and your budget — we will put together a Winner assortment that makes the moment unforgettable, from gentle sparklers to a grand sky finale.</p>
          <a className="btn btn-white" href="#contact">Plan My Celebration
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
}
