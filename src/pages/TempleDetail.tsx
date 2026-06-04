import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { temples } from '../data/temples';
import { ArrowLeft, MapPin, Sparkles, Mail, Building2 } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const TempleDetail: React.FC = () => {
  const { templeId } = useParams<{ templeId: string }>();
  const navigate = useNavigate();

  const temple = temples.find(t => t.id === templeId);

  if (!temple) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Temple not found.
      </div>
    );
  }

  return (
    <div>
      {/* ── Full-bleed image hero ─────────────────── */}
      <div style={{
        position: 'relative',
        height: '56vh',
        minHeight: '360px',
        overflow: 'hidden',
        background: '#0F0A05',
      }}>
        <ImageWithFallback
          src={temple.imageUrl}
          alt={temple.name}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.62 }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(15,10,5,0.15) 0%, rgba(15,10,5,0.55) 55%, rgba(15,10,5,0.9) 100%)',
        }} />

        <div className="container" style={{
          position: 'relative', height: '100%',
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          paddingBottom: '2.5rem', color: 'white', padding: '0 1.5rem 2.5rem',
        }}>
          <button
            onClick={() => navigate(-1)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', fontSize: '0.84rem', marginBottom: '1.75rem', padding: 0, fontFamily: 'var(--font-body)' }}
          >
            <ArrowLeft size={15} /> Go back
          </button>

          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            fontWeight: 600,
            color: 'white',
            marginBottom: '0.6rem',
            lineHeight: 1.15,
          }}>
            {temple.name}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem' }}>
            <MapPin size={14} /> {temple.location}
          </div>
        </div>
      </div>

      {/* ── Content ──────────────────────────────── */}
      <div className="container" style={{ padding: '4rem 1.5rem 5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '4rem', alignItems: 'start' }}>

          {/* Main content */}
          <div>
            <div className="section-label">About This Temple</div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 600, marginBottom: '1.25rem', color: 'var(--text-dark)' }}>
              History &amp; Description
            </h2>
            <p style={{ color: 'var(--text-mid)', lineHeight: 1.9, fontSize: '1.05rem' }}>
              {temple.description}
            </p>

            {/* Significance */}
            <div className="significance-box" style={{ marginTop: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.875rem', position: 'relative' }}>
                <Sparkles size={17} color="var(--gold)" />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                  Significance
                </span>
              </div>
              <p style={{ fontStyle: 'italic', color: 'var(--text-mid)', lineHeight: 1.85, position: 'relative' }}>
                {temple.significance}
              </p>
            </div>
          </div>

          {/* Sticky sidebar */}
          <div style={{ position: 'sticky', top: '5.5rem' }}>
            <div style={{
              background: 'var(--white)',
              borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow-lg)',
              overflow: 'hidden',
              border: '1px solid rgba(28,14,10,0.05)',
            }}>
              {/* Sidebar header */}
              <div style={{ background: 'var(--maroon)', padding: '1.6rem' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Plan Your Visit
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.83rem', lineHeight: 1.6 }}>
                  This temple can be included in a guided tour package.
                </p>
              </div>

              {/* Sidebar body */}
              <div style={{ padding: '1.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '1.5rem' }}>
                  <MapPin size={16} color="var(--maroon)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '2px' }}>Location</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-dark)', fontWeight: 500 }}>{temple.location}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '1.75rem' }}>
                  <Building2 size={16} color="var(--maroon)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '2px' }}>Temple Name</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-dark)', fontWeight: 500 }}>{temple.name}</div>
                  </div>
                </div>

                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  Contact us to include <strong style={{ color: 'var(--text-dark)' }}>{temple.name}</strong> in a custom itinerary, or browse our existing tours.
                </p>

                <a
                  href="mailto:hello@harigs.com"
                  className="btn btn-primary"
                  style={{ width: '100%', marginBottom: '0.65rem' }}
                >
                  <Mail size={15} /> Enquire About This Temple
                </a>
                <button
                  onClick={() => navigate('/tours')}
                  className="btn btn-ghost"
                  style={{ width: '100%' }}
                >
                  Browse Tour Packages
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleDetail;
