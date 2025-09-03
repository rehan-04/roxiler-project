import { z } from 'zod';
export const createStoreSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  address: z.string().max(400),
  ownerId: z.number().int().optional().nullable()
});

export const listQuerySchema = z.object({
  search: z.string().optional(),
  name: z.string().optional(),
  email: z.string().optional(),
  address: z.string().optional(),
  role: z.enum(['ADMIN','USER','STORE_OWNER']).optional(),
  sortBy: z.enum(['name','email','address','rating','createdAt']).optional(),
  sortOrder: z.enum(['asc','desc']).optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional()
}).partial();
