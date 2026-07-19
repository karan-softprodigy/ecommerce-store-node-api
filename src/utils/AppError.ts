/**
 * Errors thrown as AppError are "expected" (bad input, not found, unauthorized)
 * and are rendered to the client with their own status/message. Anything else
 * that bubbles up to the error handler is treated as an unexpected 500.
 */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational = true;
  public readonly details?: unknown;

  constructor(message: string, statusCode = 400, details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }

  static notFound(resource = 'Resource') {
    return new AppError(`${resource} not found.`, 404);
  }

  static unauthorized(message = 'You must be signed in to do that.') {
    return new AppError(message, 401);
  }

  static forbidden(message = 'You do not have permission to do that.') {
    return new AppError(message, 403);
  }

  static badRequest(message: string, details?: unknown) {
    return new AppError(message, 400, details);
  }

  static conflict(message: string) {
    return new AppError(message, 409);
  }
}
