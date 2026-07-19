import { z } from 'zod';

export const userIdParamsSchema = z.object({
  id: z.string().uuid('Invalid user id.')
});

export const updateUserRoleSchema = z.object({
  role: z.enum(['admin', 'customer'])
});
