import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface MenuItem {
  id: number;
  title: string;
  type: 'project' | 'idea' | 'in-progress' | 'completed';
  description: string;
  status: 'active' | 'completed' | 'planning';
  createdAt: string;
}

const Sidebar = ({ isVisible }: { isVisible: boolean }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Dinamik menü verilerini çek
  const fetchMenuItems = async () => {
    try {
      // Backend'den menü verilerini çek
      const response = await fetch('/api/menu');
      if (response.ok) {
        const data = await response.json();
        setMenuItems(data);
      } else {
        // Backend yoksa örnek veriler
        setMenuItems([
          {
            id: 1,
            title: 'E-Ticaret Platformu',
            type: 'project',
            description: 'Modern e-ticaret çözümü',
            status: 'completed',
            createdAt: '2024-01-15'
          },
          {
            id: 2,
            title: 'CRM Sistemi',
            type: 'project',
            description: 'Müşteri yönetim sistemi',
            status: 'in-progress',
            createdAt: '2024-02-10'
          },
          {
            id: 3,
            title: 'Mobil Uygulama',
            type: 'idea',
            description: 'Cross-platform mobil uygulama',
            status: 'planning',
            createdAt: '2024-03-01'
          },
          {
            id: 4,
            title: 'Dashboard Projesi',
            type: 'project',
            description: 'Analitik dashboard',
            status: 'completed',
            createdAt: '2024-01-20'
          },
          {
            id: 5,
            title: 'API Entegrasyonu',
            type: 'idea',
            description: 'Üçüncü parti API entegrasyonları',
            status: 'planning',
            createdAt: '2024-03-15'
          }
        ]);
      }
    } catch (error) {
      console.error('Menü verileri yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#10b981';
      case 'in-progress': return '#f59e0b';
      case 'planning': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Tamamlandı';
      case 'in-progress': return 'Devam Ediyor';
      case 'planning': return 'Planlama';
      default: return 'Bilinmiyor';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'project': return '🚀';
      case 'idea': return '💡';
      case 'in-progress': return '⚡';
      case 'completed': return '✅';
      default: return '📁';
    }
  };

  if (loading) {
    return (
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Projeler</h3>
        </div>
        <div className="sidebar-content">
          <div className="loading">Yükleniyor...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`sidebar ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="sidebar-header">
        <h3>Projeler</h3>
        <div className="sidebar-stats">
          <div className="stat">
            <span className="stat-number">{menuItems.filter(item => item.status === 'completed').length}</span>
            <span className="stat-label">Tamamlandı</span>
          </div>
          <div className="stat">
            <span className="stat-number">{menuItems.filter(item => item.status === 'in-progress').length}</span>
            <span className="stat-label">Devam Ediyor</span>
          </div>
          <div className="stat">
            <span className="stat-number">{menuItems.filter(item => item.status === 'planning').length}</span>
            <span className="stat-label">Planlama</span>
          </div>
        </div>
      </div>
      
      <div className="sidebar-content">
        <div className="menu-section">
          <h4>Yapılan Projeler</h4>
          {menuItems
            .filter(item => item.status === 'completed')
            .map(item => (
              <div key={item.id} className="menu-item completed">
                <div className="menu-item-header">
                  <span className="menu-icon">{getTypeIcon(item.type)}</span>
                  <span className="menu-title">{item.title}</span>
                </div>
                <p className="menu-description">{item.description}</p>
                <div className="menu-meta">
                  <span className="menu-status" style={{ color: getStatusColor(item.status) }}>
                    {getStatusText(item.status)}
                  </span>
                  <span className="menu-date">{new Date(item.createdAt).toLocaleDateString('tr-TR')}</span>
                </div>
              </div>
            ))}
        </div>

        <div className="menu-section">
          <h4>Devam Eden Projeler</h4>
          {menuItems
            .filter(item => item.status === 'in-progress')
            .map(item => (
              <div key={item.id} className="menu-item in-progress">
                <div className="menu-item-header">
                  <span className="menu-icon">{getTypeIcon(item.type)}</span>
                  <span className="menu-title">{item.title}</span>
                </div>
                <p className="menu-description">{item.description}</p>
                <div className="menu-meta">
                  <span className="menu-status" style={{ color: getStatusColor(item.status) }}>
                    {getStatusText(item.status)}
                  </span>
                  <span className="menu-date">{new Date(item.createdAt).toLocaleDateString('tr-TR')}</span>
                </div>
              </div>
            ))}
        </div>

        <div className="menu-section">
          <h4>Proje Fikirleri</h4>
          {menuItems
            .filter(item => item.status === 'planning')
            .map(item => (
              <div key={item.id} className="menu-item planning">
                <div className="menu-item-header">
                  <span className="menu-icon">{getTypeIcon(item.type)}</span>
                  <span className="menu-title">{item.title}</span>
                </div>
                <p className="menu-description">{item.description}</p>
                <div className="menu-meta">
                  <span className="menu-status" style={{ color: getStatusColor(item.status) }}>
                    {getStatusText(item.status)}
                  </span>
                  <span className="menu-date">{new Date(item.createdAt).toLocaleDateString('tr-TR')}</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
