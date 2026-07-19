import type { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { loginUser, registerUser } from './auth.service.js';
import { getUserOrThrow } from '../users/users.service.js';
import { AppError } from '../../utils/AppError.js';

export const registerHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await registerUser(req.body);
  res.status(201).json({ data: result });
});

export const loginHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await loginUser(req.body);
  res.json({ data: result });
});

export const meHandler = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw AppError.unauthorized();
  res.json({ data: getUserOrThrow(req.user.id) });
});
