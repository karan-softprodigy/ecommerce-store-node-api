import { z } from 'zod';

export const productIdParamsSchema = z.object({
  id: z.string().uuid('Invalid product id.')
});

export const listProductsQuerySchema = z.object({
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(50).optional(),
  category: z.string().optional(),
  search: z.string().optional(),
  sort: z.enum(['price_asc', 'price_desc', 'newest', 'rating']).optional()
});

export const createProductSchema = z.object({
  name: z.string().trim().min(2),
  category: z.string().trim().min(2),
  price: z.number().positive(),
  stock: z.number().int().min(0),
  rating: z.number().min(0).max(5).default(0),
  image: z.string().url(),
  description: z.string().trim().min(10)
});

export const updateProductSchema = createProductSchema.partial();
