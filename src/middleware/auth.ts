import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/AppError.js';
import { verifyToken } from '../utils/jwt.js';
import { findUserById } from '../modules/users/users.repository.js';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: { id: string; email: string; role: 'admin' | 'customer' };
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return next(AppError.unauthorized());
  }

  try {
    const payload = verifyToken(header.slice('Bearer '.length));
    const user = findUserById(payload.sub);
    if (!user) return next(AppError.unauthorized('This session is no longer valid.'));

    req.user = { id: user.id, email: user.email, role: user.role };
    next();
  } catch {
    next(AppError.unauthorized('Your session has expired. Please sign in again.'));
  }
}

export function requireRole(...roles: Array<'admin' | 'customer'>) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) return next(AppError.unauthorized());
    if (!roles.includes(req.user.role)) return next(AppError.forbidden());
    next();
  };
}
