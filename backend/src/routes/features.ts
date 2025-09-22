import { Router } from 'express';
import { Feature } from '../types';

const router = Router();

// Sample features data
const features: Feature[] = [
  {
    id: 1,
    title: 'Hızlı Geliştirme',
    desc: 'Vite dev server ile anında Hot Module Replacement (HMR)',
    icon: 'Zap'
  },
  {
    id: 2,
    title: 'Modern Teknolojiler',
    desc: 'React 18, TypeScript ve en güncel web standartları',
    icon: 'Code'
  },
  {
    id: 3,
    title: 'Ölçeklenebilir Mimari',
    desc: 'Modüler yapı ile kolay genişletilebilir kod organizasyonu',
    icon: 'Layers'
  },
  {
    id: 4,
    title: 'Type Safety',
    desc: 'End-to-end tip güvenliği ile daha az hata, daha hızlı geliştirme',
    icon: 'Shield'
  },
  {
    id: 5,
    title: 'Test Coverage',
    desc: 'Kapsamlı test stratejisi ile güvenilir kod kalitesi',
    icon: 'CheckCircle'
  },
  {
    id: 6,
    title: 'Developer Experience',
    desc: 'ESLint, Prettier ve pre-commit hooks ile tutarlı kod',
    icon: 'Smile'
  }
];

router.get('/', (req, res) => {
  res.json(features);
});

export default router;
