import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Özellikler', path: '/#features' },
    { name: 'İletişim', path: '/contact' },
    { name: 'Başla', path: '/#hero' },
  ];

  const isActive = (path: string) => {
    if (path === '/#features' || path === '/#hero') {
      return location.pathname === '/';
    }
    return location.pathname === path;
  };

  return (
    <nav style={{
      backgroundColor: 'white',
      borderBottom: '1px solid #e5e7eb',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{
        maxWidth: '72rem',
        margin: '0 auto',
        padding: '0 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo */}
        <Link to="/" style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          color: '#2563eb',
          textDecoration: 'none'
        }}>
          CACA
        </Link>

        {/* Desktop Navigation */}
        <div style={{
          display: 'flex',
          gap: '2rem',
          alignItems: 'center'
        }}>
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              style={{
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'color 0.2s',
                padding: item.name === 'Başla' ? '0.5rem 1rem' : '0',
                backgroundColor: item.name === 'Başla' ? '#2563eb' : 'transparent',
                color: item.name === 'Başla' ? 'white' : (isActive(item.path) ? '#2563eb' : '#4b5563'),
                borderRadius: item.name === 'Başla' ? '0.5rem' : '0'
              }}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <div style={{ display: 'none' }}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: '#4b5563',
              cursor: 'pointer',
              fontSize: '1.5rem'
            }}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div style={{
          backgroundColor: 'white',
          borderTop: '1px solid #e5e7eb',
          padding: '1rem 0'
        }}>
          <div style={{ padding: '0 1rem' }}>
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                style={{
                  display: 'block',
                  padding: '0.75rem 0',
                  color: isActive(item.path) ? '#2563eb' : '#4b5563',
                  textDecoration: 'none',
                  fontWeight: '500',
                  borderBottom: '1px solid #f3f4f6'
                }}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
