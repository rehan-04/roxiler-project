import { z } from 'zod';
const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-={}[\]|;:'",.<>/?]).{8,16}$/;

export const createUserSchema = z.object({
  name: z.string().min(20).max(60),
  email: z.string().email(),
  address: z.string().max(400),
  password: z.string().regex(passwordRegex),
  role: z.enum(['ADMIN','USER','STORE_OWNER'])
});
