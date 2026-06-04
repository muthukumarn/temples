import React from 'react';
import { useNavigate } from 'react-router-dom';
import { tours, temples } from '../data/temples';
import { Clock, MapPin } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const TourList: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--color-deep-red)' }}>Our Pilgrimage Packages</h1>
      
      <div className="grid">
        {tours.map((tour) => {
          // Get the first temple image for the card
          const firstTemple = temples.find(t => t.id === tour.templeIds[0]);
          
          return (
            <div key={tour.id} className="card" onClick={() => navigate(`/tours/${tour.id}`)}>
              <ImageWithFallback src={firstTemple?.imageUrl} alt={tour.title} className="card-image" />
              <div className="card-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ 
                    backgroundColor: 'var(--color-cream)', 
                    color: 'var(--color-deep-red)', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase'
                  }}>
                    {tour.category.replace('-', ' ')}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', color: '#666' }}>
                    <Clock size={14} style={{ marginRight: '4px' }} />
                    {tour.duration}
                  </div>
                </div>
                <h3 className="card-title">{tour.title}</h3>
                <p className="card-subtitle">{tour.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-saffron)', fontWeight: 600 }}>
                  View Details <Clock size={16} style={{ marginLeft: '8px' }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TourList;
