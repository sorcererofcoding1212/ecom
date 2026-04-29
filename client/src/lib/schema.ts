import { z } from "zod";

export const loginSchema = z.object({
  email: z.string(),
  password: z.string(),
});

export const registerSchema = z.object({
  email: z.string(),
  password: z.string(),
  first_name: z.string(),
  last_name: z.string().optional(),
  username: z.string(),
});

export const publishProductSchema = z.object({
  product_name: z.string(),
  product_desc: z.string(),
  product_picture: z.string(),
  price: z.number(),
  category: z.string(),
});
