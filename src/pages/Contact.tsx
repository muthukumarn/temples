import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Calendar, Users } from 'lucide-react';
import { tours } from '../data/temples';
import { siteConfig } from '../config/site';

// Set VITE_FORMSPREE_ID in your environment to enable real form submission.
// Get a free form ID at https://formspree.io
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

const filteredTours = siteConfig.category === 'all'
  ? tours
  : tours.filter(t => t.category === siteConfig.category);

type Status = 'idle' | 'sending' | 'success' | 'error';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    tour: '',
    travelMonth: '',
    groupSize: '',
    message: '',
  });

  const set = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    if (!FORMSPREE_ID) {
      // Fallback: open email client
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nTour: ${form.tour}\nTravel Month: ${form.travelMonth}\nGroup Size: ${form.groupSize}\n\n${form.message}`
      );
      window.location.href = `mailto:hello@harigs.com?subject=Pilgrimage Enquiry — ${form.tour || 'General'}&body=${body}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', phone: '', tour: '', travelMonth: '', groupSize: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.7rem 1rem',
    border: '1.5px solid var(--stone)',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontFamily: 'var(--font-body)',
    color: 'var(--text-dark)',
    background: 'var(--white)',
    transition: 'border-color 0.2s',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: 'var(--text-mid)',
    marginBottom: '0.4rem',
    letterSpacing: '0.03em',
  };

  const months = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December',
  ];

  return (
    <div>
      {/* Page header */}
      <div style={{ background: 'var(--text-dark)', padding: '4.5rem 0 3.5rem', color: 'white' }}>
        <div className="container">
          <div style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '1rem' }}>
            Get in Touch
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white', marginBottom: '0.875rem', fontWeight: 600 }}>
            Plan Your Pilgrimage
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '500px', lineHeight: 1.75 }}>
            Tell us about your plans and we'll put together a personalised itinerary — no group tours, just you and a knowledgeable local guide.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '4rem 1.5rem 5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '4rem', alignItems: 'start' }}>

          {/* ── Form ──────────────────────────────── */}
          <div>
            {status === 'success' ? (
              <div style={{
                padding: '3rem',
                background: '#F0FDF4',
                borderRadius: 'var(--radius)',
                border: '1.5px solid #86EFAC',
                textAlign: 'center',
              }}>
                <CheckCircle size={48} color="#16A34A" style={{ margin: '0 auto 1.5rem' }} />
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', color: '#15803D', marginBottom: '0.75rem' }}>
                  Message Received!
                </h2>
                <p style={{ color: '#166534', lineHeight: 1.7 }}>
                  Thank you — we'll get back to you within 24 hours with a personalised itinerary.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="btn btn-primary"
                  style={{ marginTop: '2rem' }}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={labelStyle}>Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={set('name')}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'var(--maroon)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--stone)')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set('email')}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'var(--maroon)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--stone)')}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={labelStyle}>Phone / WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={set('phone')}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'var(--maroon)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--stone)')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Number of Pilgrims</label>
                    <select
                      value={form.groupSize}
                      onChange={set('groupSize')}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'var(--maroon)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--stone)')}
                    >
                      <option value="">Select group size</option>
                      <option>1 (Solo)</option>
                      <option>2 (Couple)</option>
                      <option>3 – 5</option>
                      <option>6 – 10</option>
                      <option>11 – 20</option>
                      <option>20+</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={labelStyle}>Tour of Interest</label>
                    <select
                      value={form.tour}
                      onChange={set('tour')}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'var(--maroon)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--stone)')}
                    >
                      <option value="">Select a tour</option>
                      {filteredTours.map(t => (
                        <option key={t.id} value={t.title}>{t.title} ({t.duration})</option>
                      ))}
                      <option value="Custom">Custom Itinerary</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Preferred Travel Month</label>
                    <select
                      value={form.travelMonth}
                      onChange={set('travelMonth')}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'var(--maroon)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--stone)')}
                    >
                      <option value="">Select month</option>
                      {months.map(m => <option key={m}>{m} 2026</option>)}
                      {months.map(m => <option key={m + '27'}>{m} 2027</option>)}
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '1.75rem' }}>
                  <label style={labelStyle}>Special Requirements or Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about any special requirements, accessibility needs, specific temples you'd like to prioritise, or questions you have..."
                    value={form.message}
                    onChange={set('message')}
                    style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.65 }}
                    onFocus={e => (e.target.style.borderColor = 'var(--maroon)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--stone)')}
                  />
                </div>

                {status === 'error' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.875rem 1rem', background: '#FEF2F2', border: '1.5px solid #FCA5A5', borderRadius: '8px', marginBottom: '1.25rem', color: '#B91C1C', fontSize: '0.875rem' }}>
                    <AlertCircle size={16} />
                    Something went wrong. Please email us directly at hello@harigs.com
                  </div>
                )}

                {!FORMSPREE_ID && (
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    * Submitting will open your email client. To enable direct in-browser submission, configure <code>VITE_FORMSPREE_ID</code>.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ padding: '0.875rem 2.5rem', fontSize: '0.95rem' }}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : <><Send size={16} /> Send Enquiry</>}
                </button>
              </form>
            )}
          </div>

          {/* ── Sidebar ───────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Contact info */}
            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius)', padding: '1.75rem', boxShadow: 'var(--shadow-md)', border: '1px solid rgba(28,14,10,0.05)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '1.25rem', fontWeight: 600 }}>Contact Details</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Mail size={18} color="var(--maroon)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '2px' }}>Email</div>
                    <a href="mailto:hello@harigs.com" style={{ color: 'var(--maroon)', fontWeight: 500, fontSize: '0.9rem' }}>hello@harigs.com</a>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Phone size={18} color="var(--maroon)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '2px' }}>WhatsApp / Phone</div>
                    <span style={{ color: 'var(--text-dark)', fontWeight: 500, fontSize: '0.9rem' }}>Available on request</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <MapPin size={18} color="var(--maroon)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '2px' }}>Base Location</div>
                    <span style={{ color: 'var(--text-dark)', fontWeight: 500, fontSize: '0.9rem', lineHeight: 1.5, display: 'block' }}>Mathirimangala Village<br />Near Kuthalam, Mayiladuthurai Dist.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Response promise */}
            <div style={{ background: 'var(--maroon)', borderRadius: 'var(--radius)', padding: '1.75rem', color: 'white' }}>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '1rem' }}>
                <Calendar size={20} color="var(--gold-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>We respond within 24 hours</div>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65 }}>We'll reply with a personalised itinerary and any questions we have to tailor the tour to you.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <Users size={20} color="var(--gold-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Private tours only</div>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65 }}>We don't do group tours. Every pilgrimage is guided privately, at your own pace.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
