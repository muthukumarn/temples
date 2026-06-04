import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Users, Shield, Star } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

// Verified Wikimedia Commons images (correct hash paths)
const HERO_IMG  = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Gopuram_of_Mayuranathaswami_Temple.jpg/1200px-Gopuram_of_Mayuranathaswami_Temple.jpg';
const ABOUT_IMG = 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Kumbakonam-Sarangapani_Temple-WUS03048.jpg/800px-Kumbakonam-Sarangapani_Temple-WUS03048.jpg';

const stats = [
  ['60+', 'Sacred Temples'],
  ['5',   'Tour Packages'],
  ['3',   'Pilgrimage Traditions'],
  ['100+','Pilgrims Guided'],
];

const categories = [
  {
    title: 'Divya Desams',
    count: '36 Temples',
    desc:  'Sacred Vishnu temples praised by the Azhwar saints in their Divya Prabandham hymns — the heart of Vaishnava pilgrimage.',
    badgeClass: 'badge-divya',
    color: '#92400E',
    tourId: 'dd-36',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Kumbakonam-Sarangapani_Temple-WUS03048.jpg/800px-Kumbakonam-Sarangapani_Temple-WUS03048.jpg',
  },
  {
    title: 'Navagraha Temples',
    count: '9 Temples',
    desc:  'Nine temples, each dedicated to one of the nine celestial bodies — a spiritually powerful circuit unique to this region.',
    badgeClass: 'badge-navagraha',
    color: '#4C1D95',
    tourId: 'navagraha-tour',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Suryanar_Koil_in_Tamil_Nadu_JEG6875.jpg/800px-Suryanar_Koil_in_Tamil_Nadu_JEG6875.jpg',
  },
  {
    title: 'Shivalayams',
    count: '15 Temples',
    desc:  'Ancient Shiva temples in and around Mayiladuthurai — many over a thousand years old, sung by the great Tamil saints.',
    badgeClass: 'badge-shivalayam',
    color: '#831843',
    tourId: 'shivalayam-tour',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Gopuram_of_Mayuranathaswami_Temple.jpg/800px-Gopuram_of_Mayuranathaswami_Temple.jpg',
  },
];

const features = [
  {
    icon: <Users size={26} />,
    title: 'Expert Local Guides',
    desc:  'Born and raised in the region, our guides bring every temple to life with stories passed down through generations.',
  },
  {
    icon: <Shield size={26} />,
    title: 'Comfortable Home Stay',
    desc:  'Rest at our home in Mathirimangala — a peaceful, all-meals-included base from which to begin each day of your pilgrimage.',
  },
  {
    icon: <Star size={26} />,
    title: 'Curated Itineraries',
    desc:  'Every route is thoughtfully designed to minimise road time while covering every significant temple in the cluster.',
  },
];

const Home: React.FC = () => (
  <div>
    {/* ── Hero ─────────────────────────────────── */}
    <section style={{
      position: 'relative',
      height: '92vh',
      minHeight: '580px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: '#0F0A05',
    }}>
      <img
        src={HERO_IMG}
        alt="South Indian temple gopuram"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }}
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(15,10,5,0.25) 0%, rgba(15,10,5,0.55) 55%, rgba(15,10,5,0.92) 100%)',
      }} />

      <div className="container" style={{ position: 'relative', textAlign: 'center', color: 'white', padding: '0 1.5rem' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '1.5rem' }}>
          Sacred Journeys · Tamil Nadu
        </div>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2.4rem, 6vw, 5rem)',
          fontWeight: 600,
          lineHeight: 1.08,
          marginBottom: '1.5rem',
          color: 'white',
        }}>
          Pilgrimage Tours<br />
          from <span style={{ color: 'var(--gold-light)' }}>Mathirimangala</span>
        </h1>
        <p style={{
          fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
          maxWidth: '580px',
          margin: '0 auto 2.5rem',
          color: 'rgba(255,255,255,0.78)',
          lineHeight: 1.75,
        }}>
          Experience the divine beauty of the Cauvery delta — 60 sacred temples,
          guided by those who have walked these paths for generations.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/tours" className="btn btn-gold" style={{ fontSize: '0.95rem', padding: '0.85rem 2rem' }}>
            View Our Tours <ArrowRight size={17} />
          </Link>
          <a href="mailto:hello@harigs.com" className="btn btn-outline-white" style={{ fontSize: '0.95rem', padding: '0.85rem 2rem' }}>
            Enquire Now
          </a>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', marginTop: '3.5rem', color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem' }}>
          <MapPin size={13} /> Near Kuthalam, Mayiladuthurai District, Tamil Nadu
        </div>
      </div>
    </section>

    {/* ── Stats ────────────────────────────────── */}
    <div className="stat-bar">
      {stats.map(([n, l]) => (
        <div className="stat-item" key={l}>
          <div className="stat-number">{n}</div>
          <div className="stat-label">{l}</div>
        </div>
      ))}
    </div>

    {/* ── Categories ───────────────────────────── */}
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="section-label" style={{ display: 'block' }}>Explore by Tradition</div>
          <h2 className="section-heading">Three Paths of Pilgrimage</h2>
          <div className="divider" style={{ margin: '1rem auto 1.25rem' }} />
          <p className="section-subtext" style={{ margin: '0 auto' }}>
            Each tradition carries its own scripture, legend, and power — all within a day's drive of Mathirimangala.
          </p>
        </div>
        <div className="grid-3">
          {categories.map(cat => (
            <Link to={`/tours/${cat.tourId}`} key={cat.tourId} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="card-image-wrap">
                <ImageWithFallback src={cat.img} alt={cat.title} className="card-image" />
                <div style={{ position: 'absolute', top: '0.875rem', left: '0.875rem' }}>
                  <span className={`badge ${cat.badgeClass}`}>{cat.count}</span>
                </div>
              </div>
              <div className="card-content">
                <h3 className="card-title" style={{ color: cat.color }}>{cat.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>{cat.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.84rem', fontWeight: 600, color: cat.color }}>
                  View Temples <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* ── About ────────────────────────────────── */}
    <section className="section section-alt">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <ImageWithFallback
                src={ABOUT_IMG}
                alt="Cauvery delta temple"
                style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }}
              />
            </div>
            {/* floating badge */}
            <div style={{
              position: 'absolute', bottom: '-1.5rem', right: '-1.5rem',
              background: 'var(--maroon)', color: 'white',
              padding: '1.5rem 1.75rem', borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow-lg)', textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--gold-light)', lineHeight: 1 }}>5+</div>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginTop: '5px' }}>Years of Service</div>
            </div>
          </div>

          <div style={{ paddingBottom: '1rem' }}>
            <div className="section-label">Our Home Base</div>
            <h2 className="section-heading">
              Mathirimangala —<br />A Village Steeped in Grace
            </h2>
            <div className="divider" />
            <p style={{ color: 'var(--text-mid)', lineHeight: 1.85, marginBottom: '1.25rem' }}>
              Located near Kuthalam in the Mayiladuthurai district, Mathirimangala (also known as
              Madhirimangalam) is a serene village whose very name signifies the sacred union of
              Lord Vishnu and Goddess Lakshmi.
            </p>
            <p style={{ color: 'var(--text-mid)', lineHeight: 1.85, marginBottom: '2rem' }}>
              We provide comfortable, home-style accommodation right here — the ideal peaceful base
              from which to set out each day to the surrounding sacred temples.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--maroon)', fontWeight: 600, fontSize: '0.9rem' }}>
              <MapPin size={17} />
              Near Kuthalam, Mayiladuthurai District
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── Why us ───────────────────────────────── */}
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="section-label" style={{ display: 'block' }}>Why Travel With Us</div>
          <h2 className="section-heading">A Journey, Not Just a Trip</h2>
          <div className="divider" style={{ margin: '1rem auto 0' }} />
        </div>
        <div className="grid-3">
          {features.map(f => (
            <div key={f.title} className="feature-card">
              <div style={{ color: 'var(--maroon)', marginBottom: '1.1rem' }}>{f.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', marginBottom: '0.65rem', fontWeight: 600 }}>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.75 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA ──────────────────────────────────── */}
    <section style={{ background: 'var(--maroon)', padding: '5.5rem 0', textAlign: 'center' }}>
      <div className="container">
        <div style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: '1.25rem' }}>
          Begin Your Journey
        </div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'white', marginBottom: '1rem', fontWeight: 600 }}>
          Plan Your Sacred Pilgrimage
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '460px', margin: '0 auto 2.5rem', lineHeight: 1.75 }}>
          Reach out and we'll build an itinerary around your dates and temple interests — no group tours, just personal guidance.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/tours" className="btn btn-gold" style={{ fontSize: '0.95rem' }}>
            See All Tours <ArrowRight size={16} />
          </Link>
          <a href="mailto:hello@harigs.com" className="btn btn-outline-white" style={{ fontSize: '0.95rem' }}>
            hello@harigs.com
          </a>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
