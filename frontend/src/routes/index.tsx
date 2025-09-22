import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useFeaturesStore } from '../store/features';
import FeatureCard from '../components/FeatureCard';

const HomePage = () => {
  const { features, loading, error, fetchFeatures } = useFeaturesStore();

  useEffect(() => {
    fetchFeatures();
  }, [fetchFeatures]);

  return (
    <div>
      {/* Hero Section */}
      <section id="hero" style={{
        background: 'linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%)',
        padding: '5rem 0',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          maxWidth: '72rem',
          margin: '0 auto',
          padding: '0 1rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '1.5rem',
              lineHeight: '1.1'
            }}>
              Modern Web
              <span style={{ 
                color: '#2563eb', 
                display: 'block' 
              }}>
                Uygulamaları
              </span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: '#4b5563',
              marginBottom: '2rem',
              lineHeight: '1.6'
            }}>
              CACA Software ile hızlı, güvenli ve ölçeklenebilir full-stack web uygulamaları geliştirin. 
              En güncel teknolojilerle projelerinizi hayata geçirin.
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <Link
                to="/contact"
                style={{
                  backgroundColor: '#2563eb',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '0.5rem',
                  textDecoration: 'none',
                  fontWeight: '600',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                Hemen Başla →
              </Link>
              <button style={{
                backgroundColor: 'transparent',
                color: '#4b5563',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: '1px solid #d1d5db',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                ▶ Demo İzle
              </button>
            </div>
          </div>
          
          {/* Code Block Card */}
          <div style={{
            backgroundColor: '#1f2937',
            borderRadius: '0.5rem',
            padding: '1.5rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{ width: '0.75rem', height: '0.75rem', backgroundColor: '#ef4444', borderRadius: '50%' }}></div>
                <div style={{ width: '0.75rem', height: '0.75rem', backgroundColor: '#f59e0b', borderRadius: '50%' }}></div>
                <div style={{ width: '0.75rem', height: '0.75rem', backgroundColor: '#10b981', borderRadius: '50%' }}></div>
              </div>
              <span style={{ color: '#9ca3af', fontSize: '0.875rem', marginLeft: '1rem' }}>
                caca-app.tsx
              </span>
            </div>
            <pre style={{
              color: '#10b981',
              fontSize: '0.875rem',
              overflow: 'auto',
              fontFamily: 'Monaco, Consolas, monospace'
            }}>
              <code>{`import { create } from 'zustand'
import { api } from './lib/api'

const useAppStore = create((set) => ({
  features: [],
  loading: false,
  
  fetchFeatures: async () => {
    set({ loading: true })
    const response = await api.get('/features')
    set({ features: response.data })
  }
}))

export default useAppStore`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{
        padding: '5rem 0',
        backgroundColor: 'white'
      }}>
        <div style={{
          maxWidth: '72rem',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '1rem'
            }}>
              Neden CACA Software?
            </h2>
            <p style={{
              fontSize: '1.25rem',
              color: '#4b5563',
              maxWidth: '48rem',
              margin: '0 auto'
            }}>
              Modern web geliştirme standartlarını benimseyen, 
              performans odaklı çözümler sunuyoruz.
            </p>
          </div>

          {loading && (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <div style={{
                display: 'inline-block',
                width: '2rem',
                height: '2rem',
                border: '3px solid #e5e7eb',
                borderTop: '3px solid #2563eb',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
              <p style={{ marginTop: '1rem', color: '#6b7280' }}>
                Özellikler yükleniyor...
              </p>
            </div>
          )}

          {error && (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <p style={{ color: '#dc2626', marginBottom: '1rem' }}>{error}</p>
              <button 
                onClick={fetchFeatures}
                style={{
                  backgroundColor: '#2563eb',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '0.5rem',
                  border: 'none',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Tekrar Dene
              </button>
            </div>
          )}

          {!loading && !error && features.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem'
            }}>
              {features.map((feature) => (
                <FeatureCard
                  key={feature.id}
                  feature={feature}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: '#2563eb',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '72rem',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '1rem'
          }}>
            Projenizi Hayata Geçirin
          </h2>
          <p style={{
            fontSize: '1.25rem',
            marginBottom: '2rem',
            opacity: '0.9',
            maxWidth: '42rem',
            margin: '0 auto 2rem'
          }}>
            Modern teknolojilerle güçlü web uygulamaları geliştirmek için 
            bugün bizimle iletişime geçin.
          </p>
          <Link
            to="/contact"
            style={{
              backgroundColor: 'white',
              color: '#2563eb',
              padding: '0.75rem 2rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontWeight: '600',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'background-color 0.2s'
            }}
          >
            İletişime Geç →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
