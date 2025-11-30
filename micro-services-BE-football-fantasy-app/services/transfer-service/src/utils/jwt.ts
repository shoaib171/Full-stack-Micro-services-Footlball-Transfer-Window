import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

type Claims = { sub: string; email: string; [k: string]: any };

export function signToken(payload: Claims, expiresIn = "1d") {
  return jwt.sign(payload, env.JWT_SECRET, { algorithm: "HS256", expiresIn });
}

export function verifyToken(token: string) {
  return jwt.verify(token, env.JWT_SECRET) as Claims;
}
