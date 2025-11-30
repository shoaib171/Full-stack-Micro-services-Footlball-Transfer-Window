import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { UnauthorizedError } from '../utils/http-errors.js';

export function authGuard(req: Request, _res: Response, next: NextFunction) {
  const hdr = req.header('authorization') ?? '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : '';
  if (!token) return next(new UnauthorizedError('missing_token'));
  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as { sub: string; email: string };
    (req as any).user = payload;
    next();
  } catch {
    next(new UnauthorizedError('invalid_token'));
  }
}
