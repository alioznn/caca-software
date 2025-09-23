import { Router } from 'express';

const router = Router();

// Kullanıcı verileri (auth.ts'den import edilebilir)
const users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@cacasoftware.com',
    userType: 'admin',
    createdAt: '2024-01-01',
    isActive: true
  },
  {
    id: 2,
    name: 'Test Company',
    email: 'company@test.com',
    userType: 'company',
    createdAt: '2024-01-15',
    isActive: true
  },
  {
    id: 3,
    name: 'John Doe',
    email: 'john@test.com',
    userType: 'individual',
    createdAt: '2024-02-01',
    isActive: true
  }
];

// GET /api/admin/users - Tüm kullanıcıları getir
router.get('/users', (req, res) => {
  try {
    // Gerçek uygulamada admin kontrolü yapılmalı
    res.json(users);
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: 'Kullanıcılar alınamadı'
    });
  }
});

// GET /api/admin/stats - İstatistikleri getir
router.get('/stats', (req, res) => {
  try {
    const stats = {
      totalUsers: users.length,
      activeUsers: users.filter(u => u.isActive).length,
      companyUsers: users.filter(u => u.userType === 'company').length,
      individualUsers: users.filter(u => u.userType === 'individual').length,
      newUsersThisMonth: users.filter(u => {
        const userDate = new Date(u.createdAt);
        const now = new Date();
        return userDate.getMonth() === now.getMonth() && 
               userDate.getFullYear() === now.getFullYear();
      }).length
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: 'İstatistikler alınamadı'
    });
  }
});

// PUT /api/admin/users/:id - Kullanıcı durumunu güncelle
router.put('/users/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const userIndex = users.findIndex(u => u.id === parseInt(id));
    
    if (userIndex === -1) {
      return res.status(404).json({
        ok: false,
        error: 'Kullanıcı bulunamadı'
      });
    }

    users[userIndex].isActive = isActive;

    res.json({
      ok: true,
      user: users[userIndex]
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: 'Kullanıcı güncellenemedi'
    });
  }
});

// DELETE /api/admin/users/:id - Kullanıcıyı sil
router.delete('/users/:id', (req, res) => {
  try {
    const { id } = req.params;
    const userIndex = users.findIndex(u => u.id === parseInt(id));
    
    if (userIndex === -1) {
      return res.status(404).json({
        ok: false,
        error: 'Kullanıcı bulunamadı'
      });
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    res.json({
      ok: true,
      user: deletedUser
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: 'Kullanıcı silinemedi'
    });
  }
});

export default router;
