import { Router } from 'express';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { createOrderSchema, orderIdParamsSchema, updateOrderStatusSchema } from './orders.schema.js';
import {
  createOrderHandler,
  getOrderHandler,
  listAllOrdersHandler,
  listMyOrdersHandler,
  updateOrderStatusHandler
} from './orders.controller.js';

export const ordersRouter = Router();

ordersRouter.use(requireAuth);

ordersRouter.post('/', validate({ body: createOrderSchema }), createOrderHandler);
ordersRouter.get('/me', listMyOrdersHandler);
ordersRouter.get('/', requireRole('admin'), listAllOrdersHandler);
ordersRouter.get('/:id', validate({ params: orderIdParamsSchema }), getOrderHandler);
ordersRouter.patch(
  '/:id/status',
  requireRole('admin'),
  validate({ params: orderIdParamsSchema, body: updateOrderStatusSchema }),
  updateOrderStatusHandler
);
