import { Router } from 'express';

const router = Router();

// Dinamik menü verileri
const menuItems = [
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
  },
  {
    id: 6,
    title: 'Blog Sistemi',
    type: 'project',
    description: 'İçerik yönetim sistemi',
    status: 'in-progress',
    createdAt: '2024-02-25'
  },
  {
    id: 7,
    title: 'AI Chatbot',
    type: 'idea',
    description: 'Yapay zeka destekli müşteri hizmetleri',
    status: 'planning',
    createdAt: '2024-03-20'
  }
];

// GET /api/menu - Menü verilerini getir
router.get('/', (req, res) => {
  try {
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ 
      ok: false, 
      error: 'Menü verileri alınamadı' 
    });
  }
});

// POST /api/menu - Yeni menü öğesi ekle
router.post('/', (req, res) => {
  try {
    const { title, type, description, status } = req.body;
    
    if (!title || !type || !description || !status) {
      return res.status(400).json({
        ok: false,
        error: 'Tüm alanlar zorunludur'
      });
    }

    const newItem = {
      id: menuItems.length + 1,
      title,
      type,
      description,
      status,
      createdAt: new Date().toISOString().split('T')[0]
    };

    menuItems.push(newItem);
    
    res.status(201).json({
      ok: true,
      data: newItem
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: 'Menü öğesi eklenemedi'
    });
  }
});

// PUT /api/menu/:id - Menü öğesini güncelle
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, type, description, status } = req.body;
    
    const itemIndex = menuItems.findIndex(item => item.id === parseInt(id));
    
    if (itemIndex === -1) {
      return res.status(404).json({
        ok: false,
        error: 'Menü öğesi bulunamadı'
      });
    }

    menuItems[itemIndex] = {
      ...menuItems[itemIndex],
      title: title || menuItems[itemIndex].title,
      type: type || menuItems[itemIndex].type,
      description: description || menuItems[itemIndex].description,
      status: status || menuItems[itemIndex].status
    };

    res.json({
      ok: true,
      data: menuItems[itemIndex]
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: 'Menü öğesi güncellenemedi'
    });
  }
});

// DELETE /api/menu/:id - Menü öğesini sil
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const itemIndex = menuItems.findIndex(item => item.id === parseInt(id));
    
    if (itemIndex === -1) {
      return res.status(404).json({
        ok: false,
        error: 'Menü öğesi bulunamadı'
      });
    }

    const deletedItem = menuItems.splice(itemIndex, 1)[0];
    
    res.json({
      ok: true,
      data: deletedItem
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: 'Menü öğesi silinemedi'
    });
  }
});

export default router;
