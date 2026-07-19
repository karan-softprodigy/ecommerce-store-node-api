import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/AppError.js';
import { logger } from '../utils/logger.js';
import { config } from '../config/env.js';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(error: unknown, req: Request, res: Response, _next: NextFunction) {
  if (error instanceof ZodError) {
    res.status(422).json({
      error: {
        message: 'Validation failed.',
        details: error.flatten()
      }
    });
    return;
  }

  if (error instanceof AppError) {
    if (!error.isOperational) {
      logger.error(error.message, { stack: error.stack });
    }
    res.status(error.statusCode).json({
      error: {
        message: error.message,
        ...(error.details ? { details: error.details } : {})
      }
    });
    return;
  }

  const unexpectedError = error as Error;
  logger.error('Unhandled error', { message: unexpectedError.message, stack: unexpectedError.stack });

  res.status(500).json({
    error: {
      message: config.isProduction ? 'Something went wrong.' : unexpectedError.message
    }
  });
}
