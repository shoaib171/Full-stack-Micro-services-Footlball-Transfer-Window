import pkg from 'pg';
import { env } from './env.js';
const { Pool } = pkg as any;
export const pool = new Pool({ connectionString: env.DATABASE_URL, max: 10 });
