import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must have at least 2 characters').max(50),
  email: z.string().trim().toLowerCase().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must have at least 8 characters')
    .max(72, 'Password must have at most 72 characters')
    .refine(
      (val) => Buffer.byteLength(val, 'utf8') <= 72,
      'Password must not exceed 72 bytes',
    ),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});