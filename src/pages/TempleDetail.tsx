import React from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { temples, tours } from '../data/temples';
import {
  ArrowLeft, MapPin, Sparkles, Mail, Building2,
  Clock, ChevronLeft, ChevronRight, Calendar, Star,
  Navigation,
} from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const TempleDetail: React.FC = () => {
  const { templeId } = useParams<{ templeId: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  // Tour context passed via navigation state from TempleList
  const { tourId } = (location.state as { tourId?: string }) || {};
  const tour = tourId ? tours.find(t => t.id === tourId) : null;

  const orderedTemples = tour
    ? tour.templeIds.map(id => temples.find(t => t.id === id)!).filter(Boolean)
    : temples;

  const temple = temples.find(t => t.id === templeId);
  if (!temple) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Temple not found.
      </div>
    );
  }

  const currentIdx = orderedTemples.findIndex(t => t.id === templeId);
  const prevTemple = currentIdx > 0 ? orderedTemples[currentIdx - 1] : null;
  const nextTemple = currentIdx < orderedTemples.length - 1 ? orderedTemples[currentIdx + 1] : null;

  const mapSrc = temple.coordinates
    ? `https://maps.google.com/maps?q=${temple.coordinates.lat},${temple.coordinates.lng}&z=15&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(temple.name + ', ' + temple.location + ', Tamil Nadu, India')}&z=14&output=embed`;

  const navState = { tourId };

  return (
    <div>
      {/* ── Floating prev/next ───────────────── */}
      {prevTemple && (
        <div className="float-nav float-nav-prev">
          <button
            className="float-nav-btn"
            onClick={() => navigate(`/temples/${prevTemple.id}`, { state: navState })}
            title={prevTemple.name}
          >
            <ChevronLeft size={18} style={{ flexShrink: 0 }} />
            <span className="float-nav-label">{prevTemple.name}</span>
          </button>
        </div>
      )}
      {nextTemple && (
        <div className="float-nav float-nav-next">
          <button
            className="float-nav-btn"
            onClick={() => navigate(`/temples/${nextTemple.id}`, { state: navState })}
            title={nextTemple.name}
            style={{ flexDirection: 'row-reverse' }}
          >
            <ChevronRight size={18} style={{ flexShrink: 0 }} />
            <span className="float-nav-label">{nextTemple.name}</span>
          </button>
        </div>
      )}

      {/* ── Full-bleed hero ───────────────────── */}
      <div style={{
        position: 'relative',
        height: '58vh',
        minHeight: '380px',
        overflow: 'hidden',
        background: 'var(--ink)',
      }}>
        <ImageWithFallback
          src={temple.imageUrl}
          alt={temple.name}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(13,7,5,0.1) 0%, rgba(13,7,5,0.5) 50%, rgba(13,7,5,0.92) 100%)',
        }} />

        <div className="container" style={{
          position: 'relative', height: '100%',
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '0 1.5rem 2.75rem', color: 'white',
        }}>
          <button
            onClick={() => navigate(-1)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: 'rgba(255,255,255,0.52)', cursor: 'pointer', fontSize: '0.84rem', marginBottom: '1.75rem', padding: 0, fontFamily: 'var(--font-body)' }}
          >
            <ArrowLeft size={15} /> {tour ? `Back to ${tour.title}` : 'Go back'}
          </button>

          {temple.period && (
            <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '0.6rem' }}>
              {temple.period}
            </div>
          )}
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 600,
            color: 'white',
            marginBottom: '0.6rem',
            lineHeight: 1.1,
          }}>
            {temple.name}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem' }}>
              <MapPin size={14} /> {temple.location}, Tamil Nadu
            </span>
            {currentIdx >= 0 && orderedTemples.length > 1 && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem' }}>
                <Star size={12} /> Temple {currentIdx + 1} of {orderedTemples.length}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Main content ─────────────────────── */}
      <div className="container" style={{ padding: '3.5rem 1.5rem 5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '3.5rem', alignItems: 'start' }}>

          {/* Left: content */}
          <div>
            {/* About */}
            <div style={{ marginBottom: '2.5rem' }}>
              <span className="section-label">About This Temple</span>
              <p style={{ color: 'var(--text-mid)', lineHeight: 1.9, fontSize: '1.05rem' }}>
                {temple.description}
              </p>
            </div>

            {/* Significance */}
            <div className="significance-box" style={{ marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.875rem', position: 'relative' }}>
                <Sparkles size={17} color="var(--gold)" />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 600 }}>Significance</span>
              </div>
              <p style={{ fontStyle: 'italic', color: 'var(--text-mid)', lineHeight: 1.85, position: 'relative' }}>
                {temple.significance}
              </p>
            </div>

            {/* Enriched detail grid */}
            {(temple.deity || temple.builtBy || temple.architecture || temple.festivals || temple.openHours) && (
              <div style={{ marginBottom: '2.5rem' }}>
                <span className="section-label">Temple Details</span>
                <div className="info-grid">
                  {temple.deity && (
                    <div className="info-card" style={{ gridColumn: '1 / -1' }}>
                      <div className="info-card-label"><Building2 size={11} style={{ display: 'inline', marginRight: 4 }} />Presiding Deity</div>
                      <div className="info-card-value">{temple.deity}</div>
                    </div>
                  )}
                  {temple.builtBy && (
                    <div className="info-card">
                      <div className="info-card-label">Built By</div>
                      <div className="info-card-value">{temple.builtBy}</div>
                    </div>
                  )}
                  {temple.period && (
                    <div className="info-card">
                      <div className="info-card-label"><Calendar size={11} style={{ display: 'inline', marginRight: 4 }} />Period</div>
                      <div className="info-card-value">{temple.period}</div>
                    </div>
                  )}
                  {temple.architecture && (
                    <div className="info-card" style={{ gridColumn: '1 / -1' }}>
                      <div className="info-card-label">Architecture</div>
                      <div className="info-card-value">{temple.architecture}</div>
                    </div>
                  )}
                  {temple.festivals && (
                    <div className="info-card" style={{ gridColumn: '1 / -1' }}>
                      <div className="info-card-label"><Star size={11} style={{ display: 'inline', marginRight: 4 }} />Key Festivals</div>
                      <div className="info-card-value">{temple.festivals}</div>
                    </div>
                  )}
                  {temple.openHours && (
                    <div className="info-card">
                      <div className="info-card-label"><Clock size={11} style={{ display: 'inline', marginRight: 4 }} />Opening Hours</div>
                      <div className="info-card-value">{temple.openHours}</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* How to reach (generic based on location) */}
            <div style={{ marginBottom: '2.5rem' }}>
              <span className="section-label">How to Reach</span>
              <div className="info-card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <Navigation size={20} color="var(--maroon)" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-mid)', lineHeight: 1.75 }}>
                    {temple.location} is well-connected by road. The nearest railway station is{' '}
                    {temple.location === 'Kumbakonam' ? 'Kumbakonam (KMU)' :
                      temple.location === 'Mayiladuthurai' ? 'Mayiladuthurai (MV)' :
                        'Mayiladuthurai or Kumbakonam'}, with regular trains from Chennai and Thanjavur.
                    Auto-rickshaws and taxis are available from both stations to the temple.
                  </p>
                  <a
                    href={`https://maps.google.com/maps/search/${encodeURIComponent(temple.name + ', ' + temple.location + ', Tamil Nadu')}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginTop: '0.75rem', fontSize: '0.84rem', fontWeight: 600, color: 'var(--maroon)' }}
                  >
                    <MapPin size={13} /> Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Tour context breadcrumb */}
            {tour && (
              <div style={{ padding: '1rem 1.25rem', background: 'var(--cream-dark)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Part of: <strong style={{ color: 'var(--text-dark)' }}>{tour.title}</strong> ({tour.duration})
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {prevTemple && (
                    <button onClick={() => navigate(`/temples/${prevTemple.id}`, { state: navState })} className="btn btn-ghost" style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}>
                      <ChevronLeft size={13} /> Prev
                    </button>
                  )}
                  {nextTemple && (
                    <button onClick={() => navigate(`/temples/${nextTemple.id}`, { state: navState })} className="btn btn-primary" style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}>
                      Next <ChevronRight size={13} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: sticky sidebar */}
          <div style={{ position: 'sticky', top: '5.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Plan CTA */}
            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden', border: '1px solid rgba(13,7,5,0.05)' }}>
              <div style={{ background: 'linear-gradient(135deg, var(--maroon-dark), var(--maroon))', padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Plan Your Visit
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.83rem' }}>
                  We'll include this temple in your personalised pilgrimage.
                </p>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '1.25rem' }}>
                  <MapPin size={15} color="var(--maroon)" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <div className="info-card-label">Location</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{temple.location}, Tamil Nadu</div>
                  </div>
                </div>
                {temple.openHours && (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '1.25rem' }}>
                    <Clock size={15} color="var(--maroon)" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div className="info-card-label">Opening Hours</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{temple.openHours}</div>
                    </div>
                  </div>
                )}
                <a href="mailto:hello@harigs.com" className="btn btn-primary" style={{ width: '100%', marginBottom: '0.6rem' }}>
                  <Mail size={15} /> Enquire About This Temple
                </a>
                <Link to="/tours" className="btn btn-ghost" style={{ width: '100%' }}>
                  Browse Tour Packages
                </Link>
              </div>
            </div>

            {/* Google Map */}
            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-md)', overflow: 'hidden', border: '1px solid rgba(13,7,5,0.05)' }}>
              <div style={{ padding: '1rem 1.25rem 0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={15} color="var(--maroon)" />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: 600 }}>Location</span>
              </div>
              <iframe
                title={`Map — ${temple.name}`}
                src={mapSrc}
                className="map-frame"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleDetail;
