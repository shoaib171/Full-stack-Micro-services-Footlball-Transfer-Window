import type { Request, Response, NextFunction } from "express";
import { isHttpError } from "../utils/http-errors.js";

export function errorHandler(err: any, req: Request, res: Response, _next: NextFunction) {
   console.error("❌ ERROR:", err);
  const status = isHttpError(err) ? err.status : 500;
  const payload = isHttpError(err)
    ? { error: { code: err.code, message: err.message } }
    : { error: { code: "internal_error", message: "Something went wrong" } };

  res.status(status).json(payload);
}
