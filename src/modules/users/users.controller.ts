import type { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { changeUserRole, getAllUsers, getUserOrThrow } from './users.service.js';

export const listUsersHandler = asyncHandler(async (_req: Request, res: Response) => {
  res.json({ data: getAllUsers() });
});

export const getUserHandler = asyncHandler(async (req: Request, res: Response) => {
  res.json({ data: getUserOrThrow(req.params.id) });
});

export const updateUserRoleHandler = asyncHandler(async (req: Request, res: Response) => {
  res.json({ data: changeUserRole(req.params.id, req.body.role) });
});
