import { z } from "zod";
const passwordRegex =
  /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-={}[\]|;:'",.<>/?]).{8,16}$/;
export const signupSchema = z.object({
  name: z.string().min(20, "Name must be at least 20 chars").max(60),
  email: z.string().email(),
  address: z.string().max(400),
  password: z
    .string()
    .regex(passwordRegex, "8-16 chars, 1 uppercase, 1 special char"),
});
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
export const changePasswordSchema = z.object({
  oldPassword: z.string().min(1),
  newPassword: z
    .string()
    .regex(passwordRegex, "8-16 chars, 1 uppercase, 1 special char"),
});
