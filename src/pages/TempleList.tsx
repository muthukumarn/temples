import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tours, temples } from '../data/temples';
import { ArrowLeft, MapPin, Clock, Building2 } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const badgeClass = (cat: string) =>
  cat === 'divya-desam' ? 'badge-divya' : cat === 'navagraha' ? 'badge-navagraha' : 'badge-shivalayam';

const TempleList: React.FC = () => {
  const { tourId } = useParams<{ tourId: string }>();
  const navigate = useNavigate();

  const tour = tours.find(t => t.id === tourId);
  // Preserve tour order from templeIds array
  const tourTemples = tour
    ? tour.templeIds.map(id => temples.find(t => t.id === id)!).filter(Boolean)
    : [];

  if (!tour) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Tour not found.
      </div>
    );
  }

  return (
    <div>
      {/* Tour header */}
      <div style={{ background: 'var(--text-dark)', padding: '3.5rem 0', color: 'white' }}>
        <div className="container">
          <button
            onClick={() => navigate('/tours')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: '0.84rem', marginBottom: '1.5rem', padding: 0, fontFamily: 'var(--font-body)' }}
          >
            <ArrowLeft size={15} /> Back to all tours
          </button>

          <div style={{ marginBottom: '0.75rem' }}>
            <span className={`badge ${badgeClass(tour.category)}`}>
              {tour.category.replace('-', ' ')}
            </span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.75rem)', color: 'white', marginBottom: '1rem', fontWeight: 600 }}>
            {tour.title}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.62)', maxWidth: '560px', lineHeight: 1.75, marginBottom: '2rem' }}>
            {tour.description}
          </p>
          <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-light)', fontSize: '0.875rem', fontWeight: 500 }}>
              <Clock size={15} /> {tour.duration}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-light)', fontSize: '0.875rem', fontWeight: 500 }}>
              <Building2 size={15} /> {tour.templeIds.length} temples included
            </div>
          </div>
        </div>
      </div>

      {/* Temple grid */}
      <div className="container" style={{ padding: '3rem 1.5rem 5rem' }}>
        <div className="grid-4">
          {tourTemples.map((temple, idx) => (
            <div
              key={temple.id}
              className="img-card"
              onClick={() => navigate(`/temples/${temple.id}`, { state: { tourId } })}
            >
              <ImageWithFallback src={temple.imageUrl} alt={temple.name} />
              <div className="img-card-overlay" />
              <div className="img-card-top">
                <div className="img-card-num">#{idx + 1}</div>
              </div>
              <div className="img-card-content">
                <div className="img-card-title" style={{ fontSize: '1.1rem' }}>{temple.name}</div>
                <div className="img-card-meta">
                  <MapPin size={11} /> {temple.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TempleList;
