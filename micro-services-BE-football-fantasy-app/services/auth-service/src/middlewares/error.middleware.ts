import { type Request, type Response, type NextFunction } from "express";
import { ZodError } from "zod";
import { isHttpError } from "../utils/http-errors.js";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: "validation_error", details: err.flatten() });
  }
  if (isHttpError(err)) {
    return res.status(err.status).json({ error: err.code ?? "error", message: err.message });
  }
  console.error(err);
  return res.status(500).json({ error: "internal_error" });
}
