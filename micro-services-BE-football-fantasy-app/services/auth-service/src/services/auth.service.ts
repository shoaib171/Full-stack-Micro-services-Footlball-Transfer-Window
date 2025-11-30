import { pool } from "../db/pool.js";
import argon2 from "argon2";
import { UnauthorizedError } from "../utils/http-errors.js";
import { signToken } from "../utils/jwt.js";
import { publishUserRegistered } from "../config/kafka.js";

export type User = { id: string; email: string; password_hash: string };

async function findByEmail(email: string): Promise<User | null> {
  const { rows } = await pool.query<User>("SELECT * FROM users WHERE email=$1", [email]);
  return rows[0] ?? null;
}
async function createUser(email: string, passwordHash: string): Promise<User> {
  const { rows } = await pool.query<User>(
    `INSERT INTO users (email, password_hash) VALUES ($1,$2) RETURNING *`,
    [email, passwordHash]
  );
  return rows[0];
}

export async function authenticate(email: string, password: string): Promise<{
  token: string; user: { id: string; email: string }; isNew: boolean;
}> {
  const existing = await findByEmail(email);
  let user: User;
  let isNew = false;

  if (existing) {
    const ok = await argon2.verify(existing.password_hash, password);
    if (!ok) throw new UnauthorizedError('Invalid credentials');
    user = existing;
  } else {
    const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
    user = await createUser(email, passwordHash);
    isNew = true;

    // 🔔 publish the event so team-service can provision team + players
    await publishUserRegistered({ userId: user.id, email: user.email });
  }

  const token = signToken({ sub: user.id, email: user.email });
  return { token, user: { id: user.id, email: user.email }, isNew };
}

