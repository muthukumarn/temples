import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tours, temples } from '../data/temples';
import { Clock, Building2 } from 'lucide-react';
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
              <div key={tour.id} className="img-card" onClick={() => navigate(`/tours/${tour.id}`)}>
                <ImageWithFallback src={coverTemple?.imageUrl} alt={tour.title} />
                <div className="img-card-overlay" />
                <div className="img-card-top">
                  <span className={`badge ${badgeClass(tour.category)}`}>
                    {tour.category.replace('-', ' ')}
                  </span>
                  <div className="img-card-num" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Building2 size={10} /> {tour.templeIds.length} temples
                  </div>
                </div>
                <div className="img-card-content">
                  <div className="img-card-title">{tour.title}</div>
                  <div className="img-card-meta">
                    <Clock size={12} /> {tour.duration}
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
