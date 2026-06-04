import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tours, temples } from '../data/temples';
import { ArrowLeft, MapPin, Info } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const TempleList: React.FC = () => {
  const { tourId } = useParams<{ tourId: string }>();
  const navigate = useNavigate();

  const tour = tours.find(t => t.id === tourId);
  const tourTemples = temples.filter(t => tour?.templeIds.includes(t.id));

  if (!tour) {
    return <div className="container">Tour not found</div>;
  }

  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <button onClick={() => navigate('/tours')} className="btn" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', color: '#666' }}>
        <ArrowLeft size={18} style={{ marginRight: '8px' }} /> Back to Tours
      </button>

      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ color: 'var(--color-deep-red)', marginBottom: '1rem' }}>{tour.title}</h1>
        <p style={{ fontSize: '1.1rem', color: '#666' }}>{tour.description}</p>
        <div style={{ marginTop: '1rem', fontWeight: 600, color: 'var(--color-saffron)' }}>
          Duration: {tour.duration} | Total Temples: {tour.templeIds.length}
        </div>
      </div>

      <div className="grid">
        {tourTemples.map((temple) => (
          <div key={temple.id} className="card" onClick={() => navigate(`/temples/${temple.id}`)}>
            <ImageWithFallback src={temple.imageUrl} alt={temple.name} className="card-image" />
            <div className="card-content">
              <h3 className="card-title">{temple.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', color: '#666', marginBottom: '1rem' }}>
                <MapPin size={14} style={{ marginRight: '4px' }} />
                {temple.location}
              </div>
              <p className="card-subtitle" style={{ 
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}>
                {temple.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-saffron)', fontWeight: 600 }}>
                Learn More <Info size={16} style={{ marginLeft: '8px' }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TempleList;
