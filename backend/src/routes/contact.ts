import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { ApiResponse } from '../types';

const router = Router();

// Validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'İsim en az 2 karakter olmalıdır').optional(),
  email: z.string().email('Geçerli bir email adresi giriniz'),
  message: z.string().min(10, 'Mesaj en az 10 karakter olmalıdır'),
});

router.post('/', async (req: Request, res: Response): Promise<void> => {
  try {
    // Validate request body
    const validatedData = contactSchema.parse(req.body);
    
    // Here you would typically save to database or send email
    // For now, we'll just log and return success
    console.log('Contact form submission:', {
      ...validatedData,
      timestamp: new Date().toISOString(),
      ip: req.ip,
      userAgent: req.get('User-Agent'),
    });

    // Simulate async operation (e.g., saving to database)
    await new Promise(resolve => setTimeout(resolve, 100));

    const response: ApiResponse = {
      ok: true,
    };

    res.json(response);
    return;
  } catch (error) {
    if (error instanceof z.ZodError) {
      const response: ApiResponse = {
        ok: false,
        error: error.issues[0]?.message || 'Validation error',
      };
      res.status(400).json(response);
      return;
    }

    console.error('Contact form error:', error);
    
    const response: ApiResponse = {
      ok: false,
      error: 'Mesaj gönderilirken bir hata oluştu',
    };
    
    res.status(500).json(response);
    return;
  }
});

export default router;
