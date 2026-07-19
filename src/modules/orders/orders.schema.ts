import { z } from 'zod';

export const orderIdParamsSchema = z.object({
  id: z.string().uuid('Invalid order id.')
});

export const createOrderSchema = z.object({
  lines: z
    .array(
      z.object({
        productId: z.string().uuid(),
        quantity: z.number().int().positive()
      })
    )
    .min(1, 'An order must contain at least one item.'),
  shippingAddress: z.object({
    fullName: z.string().trim().min(2),
    address: z.string().trim().min(3),
    city: z.string().trim().min(2),
    zip: z.string().trim().regex(/^\d{5}$/, 'ZIP code must be 5 digits.')
  })
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
});
