import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code?: string,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
      code: err.code,
    });
  }

  if (err instanceof Error) {
    console.error('[Error]', err.message, err.stack);
    if (err.message.includes('Unique constraint')) {
      return res.status(409).json({ success: false, error: 'Resource already exists' });
    }
  }

  console.error('[Unexpected Error]', err);
  return res.status(500).json({ success: false, error: 'Internal server error' });
}
