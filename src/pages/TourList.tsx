import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tours, temples } from '../data/temples';
import { Clock, ArrowRight, Building2 } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';
import { siteConfig, type SiteCategory } from '../config/site';

type Category = 'all' | SiteCategory;

const LABELS: Record<string, string> = {
  'all':         'All Tours',
  'divya-desam': 'Divya Desams',
  'navagraha':   'Navagraha',
  'shivalayam':  'Shivalayams',
};

const badgeClass = (cat: string) =>
  cat === 'divya-desam' ? 'badge-divya' : cat === 'navagraha' ? 'badge-navagraha' : 'badge-shivalayam';

// On category sub-sites, start filtered and hide the filter tabs
const siteCat = siteConfig.category;
const baseTours = siteCat === 'all' ? tours : tours.filter(t => t.category === siteCat);

const TourList: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Category>('all');

  const filtered = filter === 'all' ? baseTours : baseTours.filter(t => t.category === filter);
  const showFilterTabs = siteCat === 'all';

  return (
    <div>
      {/* Page header */}
      <div style={{ background: 'var(--text-dark)', padding: '4.5rem 0 3.5rem', color: 'white' }}>
        <div className="container">
          <div style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '1rem' }}>
            Sacred Journeys
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white', marginBottom: '0.875rem', fontWeight: 600 }}>
            Our Pilgrimage Packages
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '500px', lineHeight: 1.75 }}>
            Five carefully curated tours covering 60+ temples across three traditions,
            all based from the serene village of Mathirimangala.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '3rem 1.5rem 5rem' }}>
        {/* Filter — hidden on category sub-sites */}
        {showFilterTabs && (
          <div className="filter-tabs">
            {(Object.keys(LABELS) as Category[]).map(cat => (
              <button
                key={cat}
                className={`filter-tab${filter === cat ? ' active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {LABELS[cat]}
              </button>
            ))}
          </div>
        )}

        <div className="grid-3">
          {filtered.map(tour => {
            const coverTemple = temples.find(t => t.id === tour.templeIds[0]);
            return (
              <div key={tour.id} className="card" onClick={() => navigate(`/tours/${tour.id}`)}>
                <div className="card-image-wrap">
                  <ImageWithFallback src={coverTemple?.imageUrl} alt={tour.title} className="card-image" />
                  <div style={{ position: 'absolute', top: '0.875rem', left: '0.875rem' }}>
                    <span className={`badge ${badgeClass(tour.category)}`}>
                      {tour.category.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                <div className="card-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <Clock size={12} /> {tour.duration}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <Building2 size={12} /> {tour.templeIds.length} temples
                    </div>
                  </div>
                  <h3 className="card-title">{tour.title}</h3>
                  <p style={{ fontSize: '0.87rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                    {tour.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--maroon)', fontWeight: 600, fontSize: '0.84rem' }}>
                    View Temples <ArrowRight size={13} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TourList;
