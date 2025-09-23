import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import AdminPanel from './components/Admin/AdminPanel';
import Home from './pages/Home';
import Contact from './pages/Contact';
import FeaturesPage from './pages/Features';

// Navbar Component
const Navbar = ({ onToggleSidebar }: { onToggleSidebar: () => void }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState('');

  React.useEffect(() => {
    const token = localStorage.getItem('token');
    const type = localStorage.getItem('userType');
    setIsLoggedIn(!!token);
    setUserType(type || '');
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
    setUserType('');
    window.location.href = '/';
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={onToggleSidebar}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: '0.5rem',
              color: '#6b7280',
              transition: 'background-color 0.2s'
            }}
            title="Menüyü Aç/Kapat"
          >
            ☰
          </button>
          <Link to="/" className="logo">
            <img 
              src="/logo.svg" 
              alt="CACA Software" 
              style={{ 
                width: '4rem', 
                height: '4rem',
                objectFit: 'contain'
              }} 
            />
          </Link>
        </div>
        <ul className="nav-links">
          <li><Link to="/contact">İletişim</Link></li>
          {isLoggedIn ? (
            <>
              {userType === 'admin' && (
                <li><Link to="/admin" className="btn-secondary">Admin</Link></li>
              )}
              <li><button onClick={handleLogout} className="btn-secondary">Çıkış</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="btn-secondary">Giriş</Link></li>
              <li><Link to="/register" className="btn-primary">Kayıt Ol</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

// Hero Section
const Hero = () => (
  <section className="hero">
    <div className="container">
      <h1>Modern Web Uygulamaları</h1>
      <p>CACA Software ile hızlı, güvenli ve ölçeklenebilir full-stack web uygulamaları geliştirin.</p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/contact" className="btn-primary">Hemen Başla →</Link>
        <button className="btn-secondary">Demo İzle</button>
      </div>
    </div>
  </section>
);

// Features Section
const Features = () => {
  const [features, setFeatures] = useState([]);
  const [featuresLoading, setFeaturesLoading] = useState(true);

  const fetchFeatures = async () => {
    try {
      const response = await fetch('/api/features');
      const data = await response.json();
      setFeatures(data);
    } catch (error) {
      console.error('Features yüklenemedi:', error);
    } finally {
      setFeaturesLoading(false);
    }
  };

  React.useEffect(() => {
    fetchFeatures();
  }, []);

  const defaultFeatures = [
    { id: 1, title: 'Hızlı Teslim', desc: 'Agile süreç + CI/CD ile haftalık sürümler.' },
    { id: 2, title: 'Güvenli Altyapı', desc: 'Auth, RBAC, rate limit, OWASP önlemleri.' },
    { id: 3, title: 'Ölçeklenebilir Mimari', desc: 'Bulutta yatay/dikey ölçekleme.' }
  ];

  const displayFeatures = features.length > 0 ? features : defaultFeatures;

  return (
    <section className="features">
      <div className="container">
        <h2>Özellikler</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayFeatures.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Form
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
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
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>İletişim</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          name="name"
          placeholder="Ad Soyad"
          value={formData.name}
          onChange={handleInputChange}
          className="input-field"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="E-posta"
          value={formData.email}
          onChange={handleInputChange}
          className="input-field"
          required
        />
        <textarea
          name="message"
          placeholder="Mesajınız"
          value={formData.message}
          onChange={handleInputChange}
          className="input-field"
          rows="5"
          required
        />
        <button 
          type="submit" 
          className="btn-primary" 
          disabled={isSubmitting}
          style={{ alignSelf: 'center' }}
        >
          {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
        </button>
      </form>
      
      {submitStatus === 'success' && (
        <div style={{ 
          background: '#d1fae5', 
          color: '#065f46', 
          padding: '1rem', 
          borderRadius: '0.5rem', 
          marginTop: '1rem',
          textAlign: 'center'
        }}>
          Mesajınız başarıyla gönderildi!
        </div>
      )}
      
      {submitStatus === 'error' && (
        <div style={{ 
          background: '#fee2e2', 
          color: '#991b1b', 
          padding: '1rem', 
          borderRadius: '0.5rem', 
          marginTop: '1rem',
          textAlign: 'center'
        }}>
          Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.
        </div>
      )}
    </div>
  );
};

// Footer
const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div>
        <h3>CACA Software</h3>
        <p>Modern web uygulamaları geliştirme</p>
      </div>
      <div>
        <h3>İletişim</h3>
        <p>ANKARA/Türkiye</p>
        <p>ozen@cacasoftware.com</p>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© 2025 CACA Software. Tüm hakları saklıdır.</p>
    </div>
  </footer>
);

// 404 Page
const NotFound = () => (
  <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
    <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>404</h1>
    <h2 style={{ marginBottom: '1rem' }}>Sayfa Bulunamadı</h2>
    <p style={{ marginBottom: '2rem' }}>Aradığınız sayfa mevcut değil.</p>
    <Link to="/" className="btn-primary">Ana Sayfaya Dön</Link>
  </div>
);

// Main App Component
function App() {
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  return (
    <div className="min-h-screen">
      <Sidebar isVisible={sidebarVisible} />
      <div className={`main-content ${!sidebarVisible ? 'full-width' : ''}`}>
        <Navbar onToggleSidebar={toggleSidebar} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

export default App;