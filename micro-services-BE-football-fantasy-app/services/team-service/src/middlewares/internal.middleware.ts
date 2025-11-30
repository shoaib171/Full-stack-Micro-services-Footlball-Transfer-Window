import type { Request, Response, NextFunction } from 'express';

export function internalGuard(req: Request, res: Response, next: NextFunction) {
  const secret = process.env.TEAM_INTERNAL_SECRET || '';
  const header = req.header('x-internal-secret') || '';
  if (!secret || header !== secret) {
    return res.status(401).json({ error: 'unauthorized_internal' });
  }
  return next();
}
