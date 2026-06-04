import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      <section className="hero" style={{ 
        background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1544833058-e70f9ca25c17?auto=format&fit=crop&q=80&w=1200")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Sacred Journeys from Mathirimangala</h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', maxWidth: '800px', margin: '0 auto 2rem' }}>
            Experience the divine beauty of South Indian temples with our curated tour packages.
          </p>
          <button onClick={() => navigate('/tours')} className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            Explore Our Tours <ArrowRight size={20} style={{ verticalAlign: 'middle', marginLeft: '8px' }} />
          </button>
        </div>
      </section>

      <section style={{ padding: '4rem 0', background: 'var(--color-cream)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ color: 'var(--color-deep-red)', marginBottom: '1.5rem', fontSize: '2rem' }}>Our Home: Mathirimangala</h2>
              <p style={{ marginBottom: '1rem' }}>
                Located near Mayiladudurai, Mathirimangala (or Madhirimangalam) is a serene village steeped in legend. The name itself signifies the sacred marriage of Lord Vishnu and Goddess Lakshmi.
              </p>
              <p style={{ marginBottom: '2rem' }}>
                We provide comfortable accommodation right here in this spiritual hub, making it the perfect base for your pilgrimage to Divya Desams, Navagraha temples, and ancient Shivalayams.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-deep-red)', fontWeight: 600 }}>
                <MapPin size={20} style={{ marginRight: '8px' }} />
                <span>Near Kuthalam, Mayiladuthurai District</span>
              </div>
            </div>
            <div style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
              <ImageWithFallback src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800" alt="Mathirimangala Temple" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
