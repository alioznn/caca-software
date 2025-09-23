import React, { useState, useEffect } from 'react';

const Features = () => {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatures = async () => {
      try {
        const response = await fetch('/api/features');
        const data = await response.json();
        setFeatures(data);
      } catch (error) {
        console.error('Özellikler yüklenemedi:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatures();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '1.2rem', color: '#6b7280' }}>Özellikler yükleniyor...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '700', color: '#1f2937', marginBottom: '1rem' }}>
          Özelliklerimiz
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
          Modern web uygulamaları geliştirmek için ihtiyacınız olan tüm araçları sunuyoruz
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem',
        marginBottom: '3rem'
      }}>
        {features.map((feature: any, index: number) => (
          <div key={index} style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}>
            <div style={{ 
              fontSize: '3rem', 
              marginBottom: '1rem',
              color: '#3b82f6'
            }}>
              {feature.icon || '⚡'}
            </div>
            <h3 style={{ 
              fontSize: '1.5rem', 
              fontWeight: '600', 
              color: '#1f2937',
              marginBottom: '1rem'
            }}>
              {feature.title}
            </h3>
            <p style={{ 
              color: '#6b7280', 
              lineHeight: '1.6',
              fontSize: '1rem'
            }}>
              {feature.desc}
            </p>
          </div>
        ))}
      </div>

      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '3rem',
        borderRadius: '1rem',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>
          Projenizi Başlatalım
        </h2>
        <p style={{ fontSize: '1.125rem', marginBottom: '2rem', opacity: '0.9' }}>
          Bu özelliklerle donatılmış modern web uygulamanızı geliştirmeye başlayın
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/contact" style={{
            background: 'white',
            color: '#3b82f6',
            padding: '0.75rem 2rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: '600',
            transition: 'transform 0.2s'
          }}>
            Hemen Başla
          </a>
          <a href="/register" style={{
            background: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            padding: '0.75rem 2rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: '600',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            transition: 'transform 0.2s'
          }}>
            Ücretsiz Kayıt Ol
          </a>
        </div>
      </div>
    </div>
  );
};

export default Features;