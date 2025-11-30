import { type Request, type Response, type NextFunction } from "express";
import { loginSchema } from "../utils/zod-helpers.js"; 
import * as auth from "../services/auth.service.js";
import { BadRequestError } from "../utils/http-errors.js";

/**
 * Single endpoint: if user exists → login, else → create + login.
 * Responds with a message + proper status for the FE.
 */
export async function authenticate(req: Request, res: Response, next: NextFunction) {
  try {
    const input = loginSchema.parse(req.body);
    const { token, user, isNew } = await auth.authenticate(
      input.email.toLowerCase(),
      input.password
    );

    const message = isNew ? "account_created" : "logged_in";
    const status = isNew ? 201 : 200;

    return res.status(status).json({
      message,
      token,
      user: { id: user.id, email: user.email }
    });
  } catch (err) {
    next(err);
  }
}

export async function me(req: Request, res: Response) {
  const user = (req as any).user as { sub: string; email: string } | undefined;
  if (!user) throw new BadRequestError("No user in request");
  return res.json({ id: user.sub, email: user.email });
}

export async function logout(_req: Request, res: Response) {
  return res.status(204).send();
}
