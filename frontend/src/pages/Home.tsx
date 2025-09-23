import React from 'react';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '6rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ 
            fontSize: '4rem', 
            fontWeight: '700', 
            marginBottom: '1.5rem',
            lineHeight: '1.1'
          }}>
            Modern Web <span style={{ color: '#fbbf24' }}>Uygulamaları</span>
          </h1>
          <p style={{ 
            fontSize: '1.5rem', 
            marginBottom: '3rem', 
            opacity: '0.9',
            lineHeight: '1.6'
          }}>
            CACA Software ile hızlı, güvenli ve ölçeklenebilir full-stack web uygulamaları geliştirin.
            React, Node.js ve modern teknolojilerle profesyonel çözümler sunuyoruz.
          </p>
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            marginBottom: '4rem'
          }}>
            <a href="/contact" style={{
              background: 'white',
              color: '#3b82f6',
              padding: '1rem 2.5rem',
              borderRadius: '0.75rem',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1.125rem',
              transition: 'transform 0.2s',
              display: 'inline-block'
            }}>
              🚀 Hemen Başla →
            </a>
            <a href="/features" style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              padding: '1rem 2.5rem',
              borderRadius: '0.75rem',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1.125rem',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              transition: 'transform 0.2s',
              display: 'inline-block'
            }}>
              ⭐ Özellikleri İncele
            </a>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section style={{ padding: '6rem 2rem', background: '#f9fafb' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ 
              fontSize: '3rem', 
              fontWeight: '700', 
              color: '#1f2937',
              marginBottom: '1rem'
            }}>
              Neden CACA Software?
            </h2>
            <p style={{ 
              fontSize: '1.25rem', 
              color: '#6b7280',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Modern teknolojilerle donatılmış, ölçeklenebilir ve güvenli web çözümleri
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem'
          }}>
            {[
              {
                icon: '⚡',
                title: 'Hızlı Teslim',
                desc: 'Agile süreç + CI/CD ile haftalık sürümler. Projenizi hızla hayata geçirin.'
              },
              {
                icon: '🔒',
                title: 'Güvenli Altyapı',
                desc: 'Auth, RBAC, rate limit, OWASP önlemleri. Verileriniz güvende.'
              },
              {
                icon: '📈',
                title: 'Ölçeklenebilir Mimari',
                desc: 'Bulutta yatay/dikey ölçekleme. Büyüyen işinize uyum sağlar.'
              }
            ].map((feature, index) => (
              <div key={index} style={{
                background: 'white',
                padding: '2.5rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e5e7eb',
                textAlign: 'center',
                transition: 'transform 0.2s'
              }}>
                <div style={{ 
                  fontSize: '4rem', 
                  marginBottom: '1.5rem'
                }}>
                  {feature.icon}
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
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
        color: 'white',
        padding: '6rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '3rem', 
            fontWeight: '700', 
            marginBottom: '1.5rem'
          }}>
            Projenizi Hayata Geçirin
          </h2>
          <p style={{ 
            fontSize: '1.25rem', 
            marginBottom: '3rem', 
            opacity: '0.9',
            lineHeight: '1.6'
          }}>
            Uzman ekibimizle modern web uygulamanızı geliştirin. 
            Ücretsiz danışmanlık ve proje planlaması için hemen iletişime geçin.
          </p>
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center', 
            flexWrap: 'wrap'
          }}>
            <a href="/register" style={{
              background: '#3b82f6',
              color: 'white',
              padding: '1rem 2.5rem',
              borderRadius: '0.75rem',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1.125rem',
              transition: 'transform 0.2s',
              display: 'inline-block'
            }}>
              🎯 Ücretsiz Kayıt Ol
            </a>
            <a href="/contact" style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              padding: '1rem 2.5rem',
              borderRadius: '0.75rem',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1.125rem',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              transition: 'transform 0.2s',
              display: 'inline-block'
            }}>
              💬 İletişime Geç
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;