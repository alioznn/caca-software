import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [features, setFeatures] = useState([
    { id: 1, title: 'Hızlı Geliştirme', desc: 'Vite ile ultra hızlı geliştirme deneyimi ve anında hot reload.', icon: '🚀' },
    { id: 2, title: 'Tip Güvenliği', desc: 'TypeScript ile güvenli ve hatasız kod yazın.', icon: '🔒' },
    { id: 3, title: 'Responsive Tasarım', desc: 'Tüm cihazlarda mükemmel görünüm ve kullanıcı deneyimi.', icon: '📱' }
  ]);
  const [featuresLoading, setFeaturesLoading] = useState(false);

  const fetchFeatures = async () => {
    setFeaturesLoading(true);
    try {
      const response = await fetch('/api/features');
      if (response.ok) {
        const data = await response.json();
        setFeatures(data);
      }
    } catch (error) {
      console.error('Features fetch error:', error);
    } finally {
      setFeaturesLoading(false);
    }
  };

  // Component mount olduğunda features'ları çek
  React.useEffect(() => {
    fetchFeatures();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Router>
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: 'white',
        fontFamily: 'Inter, sans-serif'
      }}>
        {/* Navbar */}
        <nav style={{
          backgroundColor: 'white',
          borderBottom: '1px solid #e5e7eb',
          padding: '1rem 0'
        }}>
          <div style={{
            maxWidth: '72rem',
            margin: '0 auto',
            padding: '0 1rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
                <Link to="/" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  textDecoration: 'none'
                }}>
                  <img 
                    src="/logo.svg" 
                    alt="CACA Software Logo" 
                    style={{ 
                      width: '4rem', 
                      height: '4rem',
                      objectFit: 'contain'
                    }}
                  />
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#2563eb'
                  }}>
                    CACA
                  </div>
                </Link>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <a href="#features" style={{ color: '#4b5563', textDecoration: 'none' }}>Özellikler</a>
              <Link to="/contact" style={{ color: '#4b5563', textDecoration: 'none' }}>İletişim</Link>
              <Link to="/contact" style={{
                backgroundColor: '#2563eb',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                textDecoration: 'none'
              }}>Başla</Link>
            </div>
          </div>
        </nav>

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%)',
        padding: '5rem 0',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '72rem',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '1.5rem'
          }}>
            Modern Web <span style={{ color: '#2563eb' }}>Uygulamaları</span>
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#4b5563',
            marginBottom: '2rem',
            maxWidth: '42rem',
            margin: '0 auto 2rem'
          }}>
            CACA Software ile hızlı, güvenli ve ölçeklenebilir full-stack web uygulamaları geliştirin.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" style={{
              backgroundColor: '#2563eb',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontWeight: '600'
            }}>
              Hemen Başla →
            </Link>
            <button onClick={() => alert('Demo özelliği yakında!')} style={{
              backgroundColor: 'transparent',
              color: '#4b5563',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              border: '1px solid #d1d5db',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
              ▶ Demo İzle
            </button>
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
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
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
              Modern web geliştirme standartlarını benimseyen, performans odaklı çözümler sunuyoruz.
            </p>
          </div>

                {featuresLoading ? (
                  <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <div style={{ fontSize: '1.5rem', color: '#6b7280' }}>Yükleniyor...</div>
                  </div>
                ) : (
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                  }}>
                    {features.map((feature) => (
                      <div key={feature.id} style={{
                        backgroundColor: '#f9fafb',
                        padding: '2rem',
                        borderRadius: '0.5rem',
                        border: '1px solid #e5e7eb',
                        textAlign: 'center'
                      }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#1f2937' }}>
                          {feature.title}
                        </h3>
                        <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                          {feature.desc}
                        </p>
                      </div>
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
            Modern teknolojilerle güçlü web uygulamaları geliştirmek için bugün bizimle iletişime geçin.
          </p>
          <Link to="/contact" style={{
            backgroundColor: 'white',
            color: '#2563eb',
            padding: '0.75rem 2rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: '600',
            display: 'inline-block'
          }}>
            İletişime Geç →
          </Link>
      </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#1f2937',
        color: 'white',
        padding: '3rem 0 2rem'
      }}>
        <div style={{
          maxWidth: '72rem',
          margin: '0 auto',
          padding: '0 1rem',
          textAlign: 'center'
        }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                  justifyContent: 'center'
                }}>
                  <img 
                    src="/logo.svg" 
                    alt="CACA Software Logo" 
                    style={{ 
                      width: '4rem', 
                      height: '4rem',
                      objectFit: 'contain'
                    }}
                  />
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#2563eb'
                  }}>
                    CACA Software
                  </div>
                </div>
          <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
            Modern web uygulamaları geliştirme uzmanı
          </p>
          <div style={{
            borderTop: '1px solid #374151',
            paddingTop: '2rem',
            color: '#9ca3af'
          }}>
            © 2025 CACA Software. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<div></div>} />
        <Route path="/contact" element={
          <div style={{
            padding: '5rem 0',
            backgroundColor: '#f9fafb',
            minHeight: '80vh'
          }}>
            <div style={{
              maxWidth: '72rem',
              margin: '0 auto',
              padding: '0 1rem'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '1rem'
                }}>
                  İletişim
                </h1>
                <p style={{
                  fontSize: '1.25rem',
                  color: '#4b5563'
                }}>
                  Bizimle iletişime geçin ve projenizi hayata geçirin.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '3rem',
                alignItems: 'start'
              }}>
                {/* İletişim Formu */}
                <div style={{
                  backgroundColor: 'white',
                  padding: '2rem',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                  <h3 style={{ 
                    marginBottom: '1.5rem', 
                    color: '#1f2937',
                    fontSize: '1.5rem',
                    fontWeight: '600'
                  }}>
                    Mesaj Gönder
                  </h3>
                  <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        color: '#374151',
                        fontWeight: '500'
                      }}>
                        İsim
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #d1d5db',
                          borderRadius: '0.5rem',
                          fontSize: '1rem',
                          outline: 'none'
                        }}
                        placeholder="Adınız ve soyadınız"
                      />
                    </div>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        color: '#374151',
                        fontWeight: '500'
                      }}>
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #d1d5db',
                          borderRadius: '0.5rem',
                          fontSize: '1rem',
                          outline: 'none'
                        }}
                        placeholder="email@example.com"
                      />
                    </div>
                    
                    <div style={{ marginBottom: '1.5rem' }}>
                      <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        color: '#374151',
                        fontWeight: '500'
                      }}>
                        Mesaj
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #d1d5db',
                          borderRadius: '0.5rem',
                          fontSize: '1rem',
                          outline: 'none',
                          resize: 'vertical'
                        }}
                        placeholder="Projeniz hakkında detayları paylaşın..."
                      />
                    </div>
                    
                    {submitStatus === 'success' && (
                      <div style={{
                        backgroundColor: '#d1fae5',
                        color: '#065f46',
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        marginBottom: '1rem',
                        border: '1px solid #a7f3d0'
                      }}>
                        ✅ Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.
                      </div>
                    )}
                    
                    {submitStatus === 'error' && (
                      <div style={{
                        backgroundColor: '#fee2e2',
                        color: '#991b1b',
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        marginBottom: '1rem',
                        border: '1px solid #fca5a5'
                      }}>
                        ❌ Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        width: '100%',
                        backgroundColor: isSubmitting ? '#9ca3af' : '#2563eb',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '0.5rem',
                        border: 'none',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                        transition: 'background-color 0.2s'
                      }}
                    >
                      {isSubmitting ? 'Gönderiliyor...' : 'Mesaj Gönder'}
        </button>
                  </form>
                </div>

                {/* İletişim Bilgileri */}
                <div style={{
                  backgroundColor: 'white',
                  padding: '2rem',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                  <h3 style={{ 
                    marginBottom: '1.5rem', 
                    color: '#1f2937',
                    fontSize: '1.5rem',
                    fontWeight: '600'
                  }}>
                    İletişim Bilgileri
                  </h3>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '1rem'
                    }}>
                      <div style={{
                        width: '3rem',
                        height: '3rem',
                        backgroundColor: '#2563eb',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem'
                      }}>
                        📧
                      </div>
                      <div>
                        <p style={{ fontWeight: '600', color: '#1f2937', margin: 0 }}>Email</p>
                              <p style={{ color: '#4b5563', margin: 0 }}>ozen@cacasoftware.com</p>
                      </div>
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '1rem'
                    }}>
                      <div style={{
                        width: '3rem',
                        height: '3rem',
                        backgroundColor: '#10b981',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem'
                      }}>
                        📞
                      </div>
                      <div>
                        <p style={{ fontWeight: '600', color: '#1f2937', margin: 0 }}>Telefon</p>
                        <p style={{ color: '#4b5563', margin: 0 }}>+90 (555) 123 45 67</p>
                      </div>
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      <div style={{
                        width: '3rem',
                        height: '3rem',
                        backgroundColor: '#f59e0b',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem'
                      }}>
                        📍
                      </div>
                      <div>
                        <p style={{ fontWeight: '600', color: '#1f2937', margin: 0 }}>Adres</p>
                        <p style={{ color: '#4b5563', margin: 0 }}>ANKARA/Türkiye</p>
                      </div>
                    </div>
                  </div>
                  
                  <div style={{
                    backgroundColor: '#f0f9ff',
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    border: '1px solid #bae6fd'
                  }}>
                    <p style={{
                      color: '#0369a1',
                      margin: 0,
                      fontSize: '0.875rem',
                      lineHeight: '1.5'
                    }}>
                      💡 <strong>İpucu:</strong> Projeniz hakkında ne kadar detay verirseniz, 
                      size o kadar hızlı ve doğru teklif sunabiliriz.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        } />
        <Route path="*" element={
          <div style={{
            padding: '5rem 0',
            textAlign: 'center',
            minHeight: '50vh'
          }}>
            <div style={{
              maxWidth: '72rem',
              margin: '0 auto',
              padding: '0 1rem'
            }}>
              <h1 style={{
                fontSize: '4rem',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '1rem'
              }}>
                404
              </h1>
              <p style={{
                fontSize: '1.25rem',
                color: '#4b5563',
                marginBottom: '2rem'
              }}>
                Sayfa bulunamadı
              </p>
              <Link to="/" style={{
                backgroundColor: '#2563eb',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontWeight: '600'
              }}>
                Ana Sayfaya Dön
              </Link>
            </div>
          </div>
        } />
      </Routes>
      </div>
    </Router>
  );
}

export default App;