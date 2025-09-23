import React, { useState, useEffect } from 'react';

interface Project {
  id: number;
  title: string;
  type: 'project' | 'idea' | 'in-progress' | 'completed';
  description: string;
  status: 'active' | 'completed' | 'planning';
  createdAt: string;
  isVisible: boolean;
}

interface User {
  id: number;
  name: string;
  email: string;
  userType: 'company' | 'individual';
  createdAt: string;
  isActive: boolean;
}

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'users' | 'settings'>('projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // Proje yönetimi
  const [newProject, setNewProject] = useState({
    title: '',
    type: 'project' as const,
    description: '',
    status: 'planning' as const,
    isVisible: true
  });

  // Verileri yükle
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [projectsRes, usersRes] = await Promise.all([
        fetch('/api/menu'),
        fetch('/api/admin/users')
      ]);

      if (projectsRes.ok) {
        const projectsData = await projectsRes.json();
        setProjects(projectsData);
      }

      if (usersRes.ok) {
        const usersData = await usersRes.json();
        setUsers(usersData);
      }
    } catch (error) {
      console.error('Veri yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject)
      });

      if (response.ok) {
        setNewProject({
          title: '',
          type: 'project',
          description: '',
          status: 'planning',
          isVisible: true
        });
        fetchData();
      }
    } catch (error) {
      console.error('Proje eklenemedi:', error);
    }
  };

  const toggleProjectVisibility = async (id: number, isVisible: boolean) => {
    try {
      await fetch(`/api/menu/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVisible })
      });
      fetchData();
    } catch (error) {
      console.error('Görünürlük güncellenemedi:', error);
    }
  };

  const deleteProject = async (id: number) => {
    if (confirm('Projeyi silmek istediğinizden emin misiniz?')) {
      try {
        await fetch(`/api/menu/${id}`, { method: 'DELETE' });
        fetchData();
      } catch (error) {
        console.error('Proje silinemedi:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="admin-container">
        <div className="loading">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <div className="admin-stats">
          <div className="stat-card">
            <h3>{projects.length}</h3>
            <p>Toplam Proje</p>
          </div>
          <div className="stat-card">
            <h3>{users.length}</h3>
            <p>Kayıtlı Kullanıcı</p>
          </div>
          <div className="stat-card">
            <h3>{projects.filter(p => p.isVisible).length}</h3>
            <p>Görünür Proje</p>
          </div>
        </div>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          Proje Yönetimi
        </button>
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Kullanıcı Yönetimi
        </button>
        <button 
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Ayarlar
        </button>
      </div>

      {activeTab === 'projects' && (
        <div className="admin-content">
          <div className="admin-section">
            <h3>Yeni Proje Ekle</h3>
            <form onSubmit={handleAddProject} className="admin-form">
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Proje Başlığı"
                  value={newProject.title}
                  onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                  required
                />
                <select
                  value={newProject.type}
                  onChange={(e) => setNewProject({...newProject, type: e.target.value as any})}
                >
                  <option value="project">Proje</option>
                  <option value="idea">Fikir</option>
                </select>
                <select
                  value={newProject.status}
                  onChange={(e) => setNewProject({...newProject, status: e.target.value as any})}
                >
                  <option value="planning">Planlama</option>
                  <option value="active">Aktif</option>
                  <option value="completed">Tamamlandı</option>
                </select>
              </div>
              <textarea
                placeholder="Proje Açıklaması"
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                required
              />
              <button type="submit" className="btn-primary">Proje Ekle</button>
            </form>
          </div>

          <div className="admin-section">
            <h3>Mevcut Projeler</h3>
            <div className="projects-list">
              {projects.map(project => (
                <div key={project.id} className="project-item">
                  <div className="project-info">
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                    <span className={`status-badge ${project.status}`}>
                      {project.status === 'completed' ? 'Tamamlandı' : 
                       project.status === 'active' ? 'Aktif' : 'Planlama'}
                    </span>
                  </div>
                  <div className="project-actions">
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={project.isVisible}
                        onChange={(e) => toggleProjectVisibility(project.id, e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                      Görünür
                    </label>
                    <button 
                      className="btn-danger"
                      onClick={() => deleteProject(project.id)}
                    >
                      Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="admin-content">
          <div className="admin-section">
            <h3>Kayıtlı Kullanıcılar</h3>
            <div className="users-list">
              {users.map(user => (
                <div key={user.id} className="user-item">
                  <div className="user-info">
                    <h4>{user.name}</h4>
                    <p>{user.email}</p>
                    <span className={`user-type ${user.userType}`}>
                      {user.userType === 'company' ? 'Şirket' : 'Bireysel'}
                    </span>
                  </div>
                  <div className="user-actions">
                    <span className={`status ${user.isActive ? 'active' : 'inactive'}`}>
                      {user.isActive ? 'Aktif' : 'Pasif'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="admin-content">
          <div className="admin-section">
            <h3>Site Ayarları</h3>
            <div className="settings-form">
              <div className="setting-item">
                <label>Site Başlığı</label>
                <input type="text" defaultValue="CACA Software" />
              </div>
              <div className="setting-item">
                <label>İletişim E-postası</label>
                <input type="email" defaultValue="ozen@cacasoftware.com" />
              </div>
              <div className="setting-item">
                <label>Adres</label>
                <input type="text" defaultValue="ANKARA/Türkiye" />
              </div>
              <button className="btn-primary">Ayarları Kaydet</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
