import type { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { AppError } from '../../utils/AppError.js';
import {
  changeOrderStatus,
  getAllOrders,
  getOrderForRequester,
  getOrdersForUser,
  placeOrder
} from './orders.service.js';

export const createOrderHandler = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw AppError.unauthorized();
  const order = placeOrder({ userId: req.user.id, ...req.body });
  res.status(201).json({ data: order });
});

export const listMyOrdersHandler = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw AppError.unauthorized();
  res.json({ data: getOrdersForUser(req.user.id) });
});

export const listAllOrdersHandler = asyncHandler(async (_req: Request, res: Response) => {
  res.json({ data: getAllOrders() });
});

export const getOrderHandler = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw AppError.unauthorized();
  res.json({ data: getOrderForRequester(req.params.id, req.user) });
});

export const updateOrderStatusHandler = asyncHandler(async (req: Request, res: Response) => {
  res.json({ data: changeOrderStatus(req.params.id, req.body.status) });
});
