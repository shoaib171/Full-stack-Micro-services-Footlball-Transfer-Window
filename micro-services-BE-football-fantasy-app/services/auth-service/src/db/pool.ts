import { Pool } from "pg";
import { env } from "../config/env.js";
import { logger } from "../config/logger.js";
export const pool = new Pool({ connectionString: env.DATABASE_URL });
pool.on("error", (err:unknown) => {
  logger.error({ err }, "pg pool error");
});
