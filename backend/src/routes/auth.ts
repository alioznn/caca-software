import { Router } from 'express';
import { z } from 'zod';

const router = Router();

// Kullanıcı verileri (gerçek uygulamada veritabanı kullanılmalı)
const users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@cacasoftware.com',
    password: 'admin123', // Gerçek uygulamada hash'lenmiş olmalı
    userType: 'admin',
    createdAt: '2024-01-01',
    isActive: true
  },
  {
    id: 2,
    name: 'Test Company',
    email: 'company@test.com',
    password: 'company123',
    userType: 'company',
    companyName: 'Test Company Ltd.',
    phone: '+90 555 123 4567',
    createdAt: '2024-01-15',
    isActive: true
  },
  {
    id: 3,
    name: 'John Doe',
    email: 'john@test.com',
    password: 'user123',
    userType: 'individual',
    phone: '+90 555 987 6543',
    createdAt: '2024-02-01',
    isActive: true
  }
];

// Validation schemas
const loginSchema = z.object({
  email: z.string().email('Geçerli e-posta girin'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalı'),
  userType: z.enum(['company', 'individual', 'admin'])
});

const registerSchema = z.object({
  name: z.string().min(2, 'Ad en az 2 karakter olmalı'),
  email: z.string().email('Geçerli e-posta girin'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalı'),
  userType: z.enum(['company', 'individual']),
  companyName: z.string().optional(),
  phone: z.string().optional()
});

// POST /api/auth/login - Giriş yap
router.post('/login', (req, res) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const { email, password, userType } = validatedData;

    // Kullanıcıyı bul
    const user = users.find(u => 
      u.email === email && 
      u.password === password && 
      u.userType === userType &&
      u.isActive
    );

    if (!user) {
      return res.status(401).json({
        ok: false,
        error: 'E-posta, şifre veya kullanıcı tipi hatalı'
      });
    }

    // Basit token (gerçek uygulamada JWT kullanılmalı)
    const token = Buffer.from(`${user.id}:${user.email}:${Date.now()}`).toString('base64');

    res.json({
      ok: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        userType: user.userType
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        ok: false,
        error: error.errors[0].message
      });
    }

    res.status(500).json({
      ok: false,
      error: 'Giriş yapılamadı'
    });
  }
});

// POST /api/auth/register - Kayıt ol
router.post('/register', (req, res) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const { name, email, password, userType, companyName, phone } = validatedData;

    // E-posta kontrolü
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({
        ok: false,
        error: 'Bu e-posta adresi zaten kullanılıyor'
      });
    }

    // Yeni kullanıcı oluştur
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password, // Gerçek uygulamada hash'lenmeli
      userType,
      companyName: userType === 'company' ? companyName : undefined,
      phone,
      createdAt: new Date().toISOString().split('T')[0],
      isActive: true
    };

    users.push(newUser);

    res.status(201).json({
      ok: true,
      message: 'Kayıt başarılı',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        userType: newUser.userType
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        ok: false,
        error: error.errors[0].message
      });
    }

    res.status(500).json({
      ok: false,
      error: 'Kayıt yapılamadı'
    });
  }
});

// GET /api/auth/me - Kullanıcı bilgilerini getir
router.get('/me', (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        ok: false,
        error: 'Token bulunamadı'
      });
    }

    // Token'ı decode et (basit implementasyon)
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const [userId, email] = decoded.split(':');

    const user = users.find(u => u.id === parseInt(userId) && u.email === email);
    
    if (!user) {
      return res.status(401).json({
        ok: false,
        error: 'Geçersiz token'
      });
    }

    res.json({
      ok: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        userType: user.userType
      }
    });
  } catch (error) {
    res.status(401).json({
      ok: false,
      error: 'Geçersiz token'
    });
  }
});

// POST /api/auth/logout - Çıkış yap
router.post('/logout', (req, res) => {
  res.json({
    ok: true,
    message: 'Çıkış yapıldı'
  });
});

export default router;
