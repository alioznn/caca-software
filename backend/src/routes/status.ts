import { Router } from 'express';
import { StatusResponse } from '../types';

const router = Router();

router.get('/', (req, res) => {
  const response: StatusResponse = {
    ok: true,
    service: 'caca-backend',
    time: new Date().toISOString(),
  };

  res.json(response);
});

export default router;
