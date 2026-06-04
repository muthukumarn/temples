import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { temples } from '../data/temples';
import { ArrowLeft, MapPin, Sparkles, Info } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const TempleDetail: React.FC = () => {
  const { templeId } = useParams<{ templeId: string }>();
  const navigate = useNavigate();

  const temple = temples.find(t => t.id === templeId);

  if (!temple) {
    return <div className="container">Temple not found</div>;
  }

  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <button onClick={() => navigate(-1)} className="btn" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', color: '#666' }}>
        <ArrowLeft size={18} style={{ marginRight: '8px' }} /> Go Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem' }}>
        <div>
          <ImageWithFallback src={temple.imageUrl} alt={temple.name} style={{ width: '100%', borderRadius: '12px', boxShadow: 'var(--shadow)', marginBottom: '2rem' }} />
        </div>
        <div>
          <h1 style={{ color: 'var(--color-deep-red)', marginBottom: '0.5rem' }}>{temple.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', color: '#666', marginBottom: '2rem' }}>
            <MapPin size={18} style={{ marginRight: '8px' }} />
            {temple.location}
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
              <Info size={20} style={{ marginRight: '8px', color: 'var(--color-saffron)' }} /> About the Temple
            </h3>
            <p style={{ lineHeight: '1.8' }}>{temple.description}</p>
          </div>

          <div style={{ padding: '1.5rem', background: 'var(--color-cream)', borderRadius: '12px', borderLeft: '4px solid var(--color-saffron)' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', color: 'var(--color-deep-red)' }}>
              <Sparkles size={20} style={{ marginRight: '8px' }} /> Significance
            </h3>
            <p style={{ fontStyle: 'italic' }}>{temple.significance}</p>
          </div>

          <div style={{ marginTop: '3rem' }}>
            <a href="mailto:hello@justharigscom" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
              Inquire About This Visit
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleDetail;
