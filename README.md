# CACA Software

Modern, hızlı ve ölçeklenebilir full-stack web uygulaması.

## 🚀 Teknolojiler

### Frontend
- **Vite** + **React 18** + **TypeScript**
- **React Router** (routing)
- **Zustand** (state management)
- **React Hook Form** + **Zod** (form validation)
- **TailwindCSS** + **PostCSS** (styling)
- **Lucide React** (icons)

### Backend
- **Node.js** + **Express** + **TypeScript**
- **CORS**, **Helmet**, **Morgan** (middleware)
- **Zod** (validation)

### Test & Quality
- **Vitest** + **React Testing Library** (frontend)
- **Jest** + **Supertest** (backend)
- **ESLint** + **Prettier**
- **Husky** + **lint-staged** (pre-commit hooks)

## 📁 Proje Yapısı

```
caca-web/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── components/    # React bileşenleri
│   │   ├── routes/        # Sayfa bileşenleri
│   │   ├── store/         # Zustand store
│   │   ├── lib/           # API ve utilities
│   │   └── styles/        # CSS dosyaları
│   └── tests/         # Frontend testleri
├── backend/           # Express backend
│   ├── src/
│   │   ├── routes/        # API rotaları
│   │   ├── middleware/    # Express middleware
│   │   └── types/         # TypeScript tipleri
│   └── tests/         # Backend testleri
└── package.json       # Kök package.json
```

## 🛠️ Kurulum

### Ön Gereksinimler
- Node.js 18+ 
- npm 8+
- WSL (Windows kullanıcıları için önerilir)

### ⚠️ WSL Notu
Windows kullanıcıları için projeyi `/home` altında tutun. Windows diskinde çalıştırmayın.

### Adımlar

1. **Bağımlılıkları yükle:**
```bash
npm install
```

2. **Frontend bağımlılıklarını yükle:**
```bash
cd frontend
npm install
```

3. **Backend bağımlılıklarını yükle:**
```bash
cd ../backend
npm install
```

4. **Kök dizine dön:**
```bash
cd ..
```

## 🚀 Geliştirme

### Tüm uygulamayı çalıştır (Frontend + Backend):
```bash
npm run dev
```

Bu komut:
- Frontend'i `http://localhost:5173` adresinde başlatır
- Backend'i `http://localhost:5000` adresinde başlatır
- Vite proxy ile `/api` isteklerini backend'e yönlendirir

### Ayrı ayrı çalıştırma:

**Frontend:**
```bash
npm --prefix frontend run dev
```

**Backend:**
```bash
npm --prefix backend run dev
```

## 🧪 Test

### Tüm testleri çalıştır:
```bash
npm test
```

### Frontend testleri:
```bash
npm --prefix frontend run test
```

### Backend testleri:
```bash
npm --prefix backend run test
```

## 🔍 Linting & Formatting

### Lint kontrolü:
```bash
npm run lint
```

### Type check:
```bash
npm run typecheck
```

## 🏗️ Build

### Production build:
```bash
npm run build
```

Bu komut:
- Frontend'i `frontend/dist/` klasörüne build eder
- Backend'i `backend/dist/` klasörüne build eder

## 🌐 API Endpoints

### Backend API (`http://localhost:5000`)

- `GET /api/status` - Sistem durumu
- `GET /api/features` - Özellikler listesi
- `POST /api/contact` - İletişim formu

## 📱 Sayfalar

- `/` - Ana sayfa (Hero + Features)
- `/contact` - İletişim formu
- `/*` - 404 sayfası

## 🚀 Dağıtım

### Frontend
- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`

### Backend
- **Render**: Node.js 20+ environment
- **Fly.io**: `fly deploy`
- **Railway**: Otomatik deploy

### Environment Variables

**Frontend (.env.local):**
```
VITE_API_BASE_URL=/api
```

**Backend (.env):**
```
PORT=5000
NODE_ENV=development
```

**Production:**
```
VITE_API_BASE_URL=https://api.caca.dev
PORT=8080
NODE_ENV=production
```

## 🎯 Özellikler

- ✅ Modern React 18 + TypeScript
- ✅ Hızlı Vite dev server
- ✅ Type-safe API calls
- ✅ Form validation (Zod)
- ✅ Responsive design (TailwindCSS)
- ✅ Test coverage
- ✅ ESLint + Prettier
- ✅ Pre-commit hooks
- ✅ WSL uyumlu

## 📄 Lisans

MIT License
