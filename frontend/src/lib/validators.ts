import { z } from 'zod';

// Contact form validation schema
export const contactSchema = z.object({
  name: z.string().min(2, 'İsim en az 2 karakter olmalıdır').optional(),
  email: z.string().email('Geçerli bir email adresi giriniz'),
  message: z.string().min(10, 'Mesaj en az 10 karakter olmalıdır'),
});

export type ContactFormData = z.infer<typeof contactSchema>;

// Feature type
export const featureSchema = z.object({
  id: z.number(),
  title: z.string(),
  desc: z.string(),
  icon: z.string().optional(),
});

export type Feature = z.infer<typeof featureSchema>;

// API Response types
export const apiResponseSchema = z.object({
  ok: z.boolean(),
  error: z.string().optional(),
});

export type ApiResponse = z.infer<typeof apiResponseSchema>;
