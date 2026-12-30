import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SectionTitle } from './Sections';

const INFO = [
  { t: 'Call / WhatsApp', d: 'Share your number with us and we will add it here for one-tap calling and WhatsApp enquiries.',
    icon: <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.13.96.36 1.9.7 2.8a2 2 0 01-.45 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0122 16.9z" /> },
  { t: 'Visit Us', d: 'Karpagaraja Fireworks, Elayirampannai. Share the full address and we will add a map link here.',
    icon: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1116 0z" /><circle cx="12" cy="10" r="3" /></> },
  { t: 'Festival Season', d: 'Order early before Diwali and major festivals — popular Winner varieties sell out fast.',
    icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></> },
  { t: 'Bulk & Corporate Gifting', d: 'Custom-branded gift boxes and carton orders for businesses, schools and events.',
    icon: <><rect x="3" y="8" width="18" height="4" /><path d="M5 12v9h14v-9M12 8v13M12 8s-4 0-4-2.5S12 3 12 8zM12 8s4 0 4-2.5S12 3 12 8z" /></> },
];

/** Enquiry form — copies a ready-to-send message (no backend / no data stored). */
export function Contact() {
  const [params] = useSearchParams();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState('Price list request');
  const [message, setMessage] = useState(
    params.get('product')
      ? `Hi Karpagaraja Fireworks! I am interested in "${params.get('product')}" (Winner brand). Please share the price and availability.`
      : '',
  );
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    const onEnquire = (e: Event) => {
      const product = (e as CustomEvent<string>).detail;
      setMessage(`Hi Karpagaraja Fireworks! I am interested in "${product}" (Winner brand). Please share the price and availability.`);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('fName')?.focus({ preventScroll: true }), 60);
    };
    window.addEventListener('kf-enquire', onEnquire);
    return () => window.removeEventListener('kf-enquire', onEnquire);
  }, []);

  const copyEnquiry = async () => {
    const lines = ['Enquiry — Karpagaraja Fireworks (Winner brand)', `Type: ${type}`];
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (phone.trim()) lines.push(`Phone: ${phone.trim()}`);
    if (message.trim()) lines.push(`Message: ${message.trim()}`);
    const text = lines.join('\n');
    const done = (ok: boolean) => setStatus({
      ok,
      text: ok
        ? '✓ Enquiry copied! Paste it in WhatsApp or share it on a call with us.'
        : 'Copy did not work here — please select and copy your message manually.',
    });
    try {
      await navigator.clipboard.writeText(text);
      done(true);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
  };

  return (
    <section id="contact" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <SectionTitle eyebrow="Contact" title={<>Let&apos;s plan your <span className="grad">celebration</span></>}>
          <p>Send an enquiry for the latest price list, bulk pricing or a custom gift-box assortment.</p>
        </SectionTitle>
        <div className="contact-grid">
          <div className="reveal">
            {INFO.map(info => (
              <div className="info-card" key={info.t}>
                <span className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{info.icon}</svg>
                </span>
                <div><h3>{info.t}</h3><p>{info.d}</p></div>
              </div>
            ))}
          </div>
          <form className="form-card reveal rd1" onSubmit={e => { e.preventDefault(); void copyEnquiry(); }}>
            <h3>Send an enquiry</h3>
            <p>Fill this in and copy your enquiry to share with us on call or WhatsApp.</p>
            <div className="form-row">
              <div className="field">
                <label htmlFor="fName">Your name</label>
                <input id="fName" type="text" placeholder="e.g. Priya Sharma" autoComplete="name"
                       value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="fPhone">Phone number</label>
                <input id="fPhone" type="tel" placeholder="e.g. 98765 43210" autoComplete="tel"
                       value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="fType">Enquiry type</label>
              <select id="fType" value={type} onChange={e => setType(e.target.value)}>
                <option>Price list request</option>
                <option>Retail order</option>
                <option>Bulk / wholesale order</option>
                <option>Gift boxes / corporate gifting</option>
                <option>Wedding / event sky show</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="fMsg">Your message</label>
              <textarea id="fMsg" placeholder="Tell us what you are looking for — products, quantities, occasion, budget…"
                        value={message} onChange={e => setMessage(e.target.value)} />
            </div>
            <div className="form-actions">
              <button className="btn btn-primary" type="submit">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>
                Copy My Enquiry
              </button>
            </div>
            <p className="copy-status" role="status" aria-live="polite"
               style={status ? { color: status.ok ? '#7ef0c9' : '#ffb3a3' } : undefined}>{status?.text ?? ''}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
