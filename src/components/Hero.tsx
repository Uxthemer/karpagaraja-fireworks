import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BrandName } from './BrandName';
import { SITE } from '../config/site.config';

interface Particle { x: number; y: number; vx: number; vy: number; life: number; hue: number; }
interface Rocket { x: number; y: number; vy: number; targetY: number; hue: number; }

/** Animated hero — tap/click the sky to launch fireworks. Scrolling does not trigger launches. */
export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef<{ particles: Particle[]; rockets: Rocket[] }>({ particles: [], rockets: [] });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let raf = 0; let w = 0; let h = 0; let lastAuto = 0;
    const resize = () => {
      const r = canvas.parentElement!.getBoundingClientRect();
      w = canvas.width = r.width; h = canvas.height = r.height;
    };
    resize(); window.addEventListener('resize', resize);
    const launch = (x?: number) => {
      state.current.rockets.push({
        x: x ?? Math.random() * w, y: h, vy: -(h * 0.012 + Math.random() * 3),
        targetY: h * (0.15 + Math.random() * 0.35), hue: Math.random() * 360,
      });
    };
    const burst = (x: number, y: number, hue: number) => {
      for (let i = 0; i < 70; i++) {
        const a = (Math.PI * 2 * i) / 70 + Math.random() * 0.1;
        const sp = 1.5 + Math.random() * 3.5;
        state.current.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, hue: hue + Math.random() * 40 });
      }
    };
    const tick = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      if (t - lastAuto > 1400) { launch(); lastAuto = t; }
      const s = state.current;
      s.rockets = s.rockets.filter(r => {
        r.y += r.vy;
        ctx.fillStyle = `hsl(${r.hue} 100% 75%)`;
        ctx.beginPath(); ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2); ctx.fill();
        if (r.y <= r.targetY) { burst(r.x, r.y, r.hue); return false; }
        return true;
      });
      s.particles = s.particles.filter(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.vx *= 0.985; p.life -= 0.012;
        if (p.life <= 0) return false;
        ctx.fillStyle = `hsla(${p.hue} 100% 65% / ${p.life})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
        return true;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onTap = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      launch(e.clientX - r.left);
    };
    canvas.addEventListener('pointerdown', onTap);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); canvas.removeEventListener('pointerdown', onTap); };
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0b0724] via-plum to-ink">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full cursor-pointer" aria-label="Tap the sky to launch fireworks" />
      <div className="pointer-events-none relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-16 pt-28 text-center sm:pt-36">
        <img src={SITE.trademark} alt="Winner trade mark" className="animate-floaty mb-4 h-20 w-20 rounded-full bg-white/95 p-1 shadow-lg" />
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-gold">Winner Brand</p>
        <h1 className="font-display text-4xl leading-tight sm:text-6xl">
          <BrandName className="text-4xl sm:text-6xl" />
          <span className="mt-1 block text-2xl text-cream sm:text-4xl">Fireworks, {SITE.location}</span>
        </h1>
        <p className="mt-4 max-w-xl text-cream/85">{SITE.tagline}</p>
        <div className="pointer-events-auto mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link to="/products" className="rounded-full bg-gold px-7 py-3 font-display font-bold text-ink shadow-lg transition hover:scale-105">Browse Products</Link>
          <Link to="/contact" className="rounded-full border border-cream/40 px-7 py-3 font-display font-bold text-cream transition hover:bg-white/10">Enquire Now</Link>
        </div>
        <p className="mt-5 text-xs text-cream/60">Tap the sky to launch fireworks 🎆</p>
        <div className="mt-8 grid w-full max-w-2xl grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          {['87 Varieties', 'Winner Brand', SITE.location, 'Price on Enquiry'].map(chip => (
            <span key={chip} className="rounded-full bg-white/10 px-3 py-2 backdrop-blur">{chip}</span>
          ))}
        </div>
      </div>
      <div className="relative overflow-hidden border-y border-gold/30 bg-black/30 py-2">
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-display text-gold">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-8">
              {['Diwali', 'Weddings', 'Temple Festivals', 'New Year', 'Birthdays', 'Grand Openings'].map(f => <span key={f}>✦ {f}</span>)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
