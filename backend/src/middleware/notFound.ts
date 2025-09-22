import { Request, Response, NextFunction } from 'express';

export default function notFound(req: Request, res: Response, _next: NextFunction) {
  res.status(404).json({
    ok: false,
    error: `Route ${req.originalUrl} not found`,
  });
}
