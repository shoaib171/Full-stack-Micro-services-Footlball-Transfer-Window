import type { ZodSchema } from 'zod';
import type { Request, Response, NextFunction } from 'express';
export const validate = (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
  const parsed = schema.safeParse({ body: req.body, query: req.query, params: req.params });
  if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
  next();
};
