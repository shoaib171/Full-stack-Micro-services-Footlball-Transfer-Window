import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.js";
import { UnauthorizedError } from "../utils/http-errors.js";

export function authGuard(req: Request, _res: Response, next: NextFunction) {
  const h = req.headers.authorization ?? "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  if (!token) throw new UnauthorizedError("Bearer token required");

  try {
    const claims = verifyToken(token);
    (req as any).user = { sub: claims.sub, email: claims.email };
    next();
  } catch {
    throw new UnauthorizedError("Invalid token");
  }
}
