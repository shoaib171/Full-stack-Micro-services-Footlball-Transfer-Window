import { type Request, type Response, type NextFunction } from "express";
import { verifyToken } from "../utils/jwt.js";
import { UnauthorizedError } from "../utils/http-errors.js";

export function authGuard(req: Request, _res: Response, next: NextFunction) {
  const hdr = req.headers.authorization ?? "";
  const token = hdr.startsWith("Bearer ") ? hdr.slice(7) : null;
  if (!token) throw new UnauthorizedError("Missing Bearer token");

  const payload = verifyToken(token);
  (req as any).user = payload;
  next();
}
