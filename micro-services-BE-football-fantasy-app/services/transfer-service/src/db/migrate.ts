import { pool } from "./pool.js";

export async function runMigrations() {
  await pool.query(`
    CREATE EXTENSION IF NOT EXISTS "pgcrypto";
    CREATE TABLE IF NOT EXISTS transfers (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      seller_team_id UUID NOT NULL,
      buyer_team_id  UUID NOT NULL,
      player_id      UUID NOT NULL,
      price          NUMERIC(12,2) NOT NULL,
      listing_id     UUID NULL,
      occurred_at    TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE INDEX IF NOT EXISTS idx_transfers_seller ON transfers(seller_team_id);
    CREATE INDEX IF NOT EXISTS idx_transfers_buyer  ON transfers(buyer_team_id);
    CREATE INDEX IF NOT EXISTS idx_transfers_player ON transfers(player_id);
  `);
  console.log('✅ transfer-service migrations applied');
}
