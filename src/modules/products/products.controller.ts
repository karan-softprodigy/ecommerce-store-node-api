import type { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { addProduct, editProduct, getProductOrThrow, getProducts, removeProduct } from './products.service.js';

export const listProductsHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = getProducts(req.query as never);
  res.json({
    data: result.items,
    meta: {
      page: result.page,
      limit: result.limit,
      totalItems: result.totalItems,
      totalPages: result.totalPages
    }
  });
});

export const getProductHandler = asyncHandler(async (req: Request, res: Response) => {
  res.json({ data: getProductOrThrow(req.params.id) });
});

export const createProductHandler = asyncHandler(async (req: Request, res: Response) => {
  res.status(201).json({ data: addProduct(req.body) });
});

export const updateProductHandler = asyncHandler(async (req: Request, res: Response) => {
  res.json({ data: editProduct(req.params.id, req.body) });
});

export const deleteProductHandler = asyncHandler(async (req: Request, res: Response) => {
  removeProduct(req.params.id);
  res.status(204).send();
});
