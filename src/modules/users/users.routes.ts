import { Router } from 'express';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { updateUserRoleSchema, userIdParamsSchema } from './users.schema.js';
import { getUserHandler, listUsersHandler, updateUserRoleHandler } from './users.controller.js';

export const usersRouter = Router();

usersRouter.use(requireAuth, requireRole('admin'));

usersRouter.get('/', listUsersHandler);
usersRouter.get('/:id', validate({ params: userIdParamsSchema }), getUserHandler);
usersRouter.patch(
  '/:id/role',
  validate({ params: userIdParamsSchema, body: updateUserRoleSchema }),
  updateUserRoleHandler
);
