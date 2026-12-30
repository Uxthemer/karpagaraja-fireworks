import { useEffect, useRef } from 'react';
import { BrandName } from './BrandName';
import { SITE } from '../config/site.config';
import { asset } from '../lib/asset';

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const hero = heroRef.current!, canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, running = true, raf = 0;
    type Rocket = { x: number; y: number; targetY: number; vy: number; color: string };
    type Particle = { x: number; y: number; vx: number; vy: number; life: number; decay: number; color: string; size: number };
    let rockets: Rocket[] = [], particles: Particle[] = [];
    const COLORS = ['#ffb020', '#ff4d2e', '#e91e7f', '#12e0c8', '#ffd27a', '#8b7bff', '#7ac74f'];

    const resize = () => {
      const r = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const launch = (x?: number, targetY?: number) => {
      rockets.push({
        x: x != null ? x : W * (0.12 + Math.random() * 0.76),
        y: H + 6,
        targetY: targetY != null ? targetY : H * (0.12 + Math.random() * 0.34),
        vy: -(H * 0.016 + Math.random() * 3),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };
    const explode = (x: number, y: number, color: string) => {
      const n = 70 + Math.floor(Math.random() * 50);
      const ring = Math.random() < 0.35;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.12;
        const sp = ring ? 3.4 + Math.random() * 0.5 : 1 + Math.random() * 4.4;
        particles.push({
          x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 1, decay: 0.008 + Math.random() * 0.01,
          color: Math.random() < 0.22 ? '#fff3d6' : color,
          size: 1.4 + Math.random() * 1.9,
        });
      }
    };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy; r.vy += 0.055;
        ctx.beginPath(); ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = r.color; ctx.fill();
        ctx.beginPath(); ctx.moveTo(r.x, r.y + 4); ctx.lineTo(r.x, r.y + 16);
        ctx.strokeStyle = 'rgba(255,210,122,.75)'; ctx.lineWidth = 2; ctx.stroke();
        if (r.y <= r.targetY || r.vy >= -1) { explode(r.x, r.y, r.color); rockets.splice(i, 1); }
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.045;
        p.life -= p.decay;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color; ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    let interval = 0;
    const timers: number[] = [];
    let io: IntersectionObserver | undefined;
    if (reduced) {
      explode(W * 0.72, H * 0.24, '#ffb020');
      explode(W * 0.24, H * 0.18, '#e91e7f');
      particles.forEach(p => {
        ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.arc(p.x + p.vx * 16, p.y + p.vy * 16, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color; ctx.fill();
      });
      ctx.globalAlpha = 1;
    } else {
      frame();
      timers.push(window.setTimeout(() => launch(W * 0.22), 250));
      timers.push(window.setTimeout(() => launch(W * 0.55), 650));
      timers.push(window.setTimeout(() => launch(W * 0.82), 1050));
      interval = window.setInterval(() => { if (running && rockets.length < 4) launch(); }, 1900);
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(en => { running = en[0].isIntersecting; }, { threshold: 0.02 });
        io.observe(hero);
      }
    }
    // Tap the sky to launch — but not when the touch is a scroll swipe
    let tapStart: { x: number; y: number } | null = null;
    const onDown = (e: PointerEvent) => { tapStart = { x: e.clientX, y: e.clientY }; };
    const onUp = (e: PointerEvent) => {
      if (!tapStart || (e.target as HTMLElement).closest('a,button')) { tapStart = null; return; }
      const moved = Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y);
      tapStart = null;
      if (moved > 12) return;
      const r = hero.getBoundingClientRect();
      launch(e.clientX - r.left, Math.max(e.clientY - r.top, H * 0.08));
    };
    hero.addEventListener('pointerdown', onDown);
    hero.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      hero.removeEventListener('pointerdown', onDown);
      hero.removeEventListener('pointerup', onUp);
      timers.forEach(clearTimeout);
      clearInterval(interval);
      io?.disconnect();
    };
  }, []);

  return (
    <>
      <div className="hero" id="top" ref={heroRef}>
        <img className="hero-bg" src={asset('/covers/hero-bg.webp')}
             alt="Illustration of colourful fireworks bursting over rooftops, palm trees and a temple gopuram during a festival night" />
        <div className="hero-shade"></div>
        <canvas className="fw-canvas" ref={canvasRef} aria-hidden="true"></canvas>
        <div className="hero-inner">
          <span className="hero-badge rise"><span className="trademark-disc"><img src={SITE.trademark} alt="Winner trade mark" /></span> Winner Brand Fireworks</span>
          <p className="hero-brand rise d1"><BrandName /><span className="brand-place">Fireworks, Elayirampannai.</span></p>
          <h1 className="rise d1">Light up every <span className="grad">celebration.</span></h1>
          <p className="hero-sub rise d2">From grand sky shots that paint the night to sparklers that make little faces glow — Karpagaraja Fireworks, Elayirampannai, brings the Winner range to your Diwali, wedding and festival nights.</p>
          <div className="hero-ctas rise d3">
            <a className="btn btn-primary" href="#products">Explore Products <Arrow /></a>
            <a className="btn btn-ghost" href="#contact">Enquire for Bulk Orders</a>
          </div>
          <p className="hero-hint rise d3">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" /></svg>
            Psst — tap anywhere on the sky to launch your own fireworks
          </p>
          <div className="hero-chips rise d4">
            <span className="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>Quality-checked packs</span>
            <span className="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></svg>Retail &amp; bulk orders</span>
            <span className="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="4" /><path d="M5 12v9h14v-9M12 8v13M12 8s-4 0-4-2.5S12 3 12 8zM12 8s4 0 4-2.5S12 3 12 8z" /></svg>Festival gift boxes</span>
            <span className="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /></svg>Safety-first guidance</span>
          </div>
        </div>
      </div>
      <Marquee />
    </>
  );
}

export function Marquee() {
  const occasions = ['Diwali', 'Weddings', 'New Year', 'Temple Festivals', 'Birthdays', 'Corporate Gifting', 'Pongal', 'House Warming'];
  const seq = [...occasions, ...occasions];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {seq.map((o, i) => <span key={i}>{o} <i>✦</i></span>)}
      </div>
    </div>
  );
}
