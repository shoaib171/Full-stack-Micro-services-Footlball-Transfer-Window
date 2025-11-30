
import { pool } from './pool.js';
import { logger } from '../config/logger.js';

const sql = `
-- 1) extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2) base table (full schema)
CREATE TABLE IF NOT EXISTS listings (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_team_id   UUID NOT NULL,
  buyer_team_id    UUID,
  player_id        UUID NOT NULL,
  price            NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  status           TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','sold','cancelled')),
  seller_team_name TEXT NOT NULL,
  player_name      TEXT NOT NULL,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3) if table exists from older version, add missing columns
ALTER TABLE listings
  ADD COLUMN IF NOT EXISTS seller_team_name TEXT NOT NULL DEFAULT ''::text;
ALTER TABLE listings
  ADD COLUMN IF NOT EXISTS player_name      TEXT NOT NULL DEFAULT ''::text;

-- 4) make sure defaults/checks are present (idempotent-ish)
ALTER TABLE listings
  ALTER COLUMN status SET DEFAULT 'active';

-- 5) indexes (idempotent)
CREATE UNIQUE INDEX IF NOT EXISTS ux_listings_player_active
  ON listings (player_id) WHERE status = 'active';

CREATE INDEX IF NOT EXISTS idx_listings_status ON listings(status);
CREATE INDEX IF NOT EXISTS idx_listings_price  ON listings(price);
CREATE INDEX IF NOT EXISTS idx_listings_team_lower   ON listings (lower(seller_team_name));
CREATE INDEX IF NOT EXISTS idx_listings_player_lower ON listings (lower(player_name));
`;

export async function runMigrations() {
  await pool.query(sql);
  logger.info('market-service migrations applied');
}
