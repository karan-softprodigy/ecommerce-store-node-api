import { Router } from 'express';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import {
  createProductSchema,
  listProductsQuerySchema,
  productIdParamsSchema,
  updateProductSchema
} from './products.schema.js';
import {
  createProductHandler,
  deleteProductHandler,
  getProductHandler,
  listProductsHandler,
  updateProductHandler
} from './products.controller.js';

export const productsRouter = Router();

productsRouter.get('/', validate({ query: listProductsQuerySchema }), listProductsHandler);
productsRouter.get('/:id', validate({ params: productIdParamsSchema }), getProductHandler);

// Writes are admin-only — mutating the catalog is not a customer action.
productsRouter.post(
  '/',
  requireAuth,
  requireRole('admin'),
  validate({ body: createProductSchema }),
  createProductHandler
);
productsRouter.patch(
  '/:id',
  requireAuth,
  requireRole('admin'),
  validate({ params: productIdParamsSchema, body: updateProductSchema }),
  updateProductHandler
);
productsRouter.delete(
  '/:id',
  requireAuth,
  requireRole('admin'),
  validate({ params: productIdParamsSchema }),
  deleteProductHandler
);
