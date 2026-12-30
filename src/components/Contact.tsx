import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SITE } from '../config/site.config';
import { SectionTitle } from './Sections';

/** Enquiry form — copies a ready-to-send message (no backend / no data stored). */
export function Contact() {
  const [params] = useSearchParams();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(
    params.get('product') ? `I am interested in: ${params.get('product')}. Please share price and availability.` : '',
  );
  const [status, setStatus] = useState('');

  const copyEnquiry = async () => {
    const text = `Hello Karpagaraja Fireworks (Winner), ${SITE.location}.\nName: ${name || '-'}\nPhone: ${phone || '-'}\n${message}`;
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Enquiry copied — paste it into WhatsApp or share it when you call us.');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove();
      setStatus('Enquiry copied — paste it into WhatsApp or share it when you call us.');
    }
  };

  const inputCls = 'w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-gold';
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle eyebrow="Contact" title="Send an Enquiry" />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-cream/90">
          <p><strong className="text-gold">Visit us:</strong> {SITE.address}</p>
          <p><strong className="text-gold">Phone:</strong> {SITE.phone}</p>
          <p><strong className="text-gold">WhatsApp:</strong> {SITE.whatsapp}</p>
          <p><strong className="text-gold">Email:</strong> {SITE.email}</p>
          <p className="text-sm text-cream/70">
            Prices are shared on enquiry. Tell us the varieties and quantities you need and we will
            confirm availability and the best price.
          </p>
          <img src={SITE.trademark} alt="Winner trade mark" className="h-20 w-20 rounded-full bg-white p-1" />
        </div>
        <form className="space-y-3" onSubmit={e => { e.preventDefault(); void copyEnquiry(); }}>
          <input className={inputCls} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
          <input className={inputCls} placeholder="Your phone / WhatsApp number" value={phone} onChange={e => setPhone(e.target.value)} />
          <textarea className={inputCls} rows={5} placeholder="Products and quantities you need…" value={message} onChange={e => setMessage(e.target.value)} />
          <button type="submit" className="w-full rounded-full bg-gold px-6 py-3 font-display font-bold text-ink transition hover:scale-[1.02]">
            Copy My Enquiry
          </button>
          {status && <p className="text-sm text-gold" role="status">{status}</p>}
        </form>
      </div>
    </section>
  );
}
