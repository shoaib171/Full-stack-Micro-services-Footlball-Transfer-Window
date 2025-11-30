import { pool } from "./pool.js";

export async function runMigrations() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS teams (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      owner_id    UUID NOT NULL,
      name        TEXT NOT NULL,
      budget      NUMERIC(12,2) NOT NULL DEFAULT 0,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    -- Players catalogue for each service (simple)
    CREATE TABLE IF NOT EXISTS players (
      id        UUID PRIMARY KEY,
      name      TEXT NOT NULL,
      position  TEXT NOT NULL CHECK (position IN ('GK','DEF','MID','ATT'))
    );

    -- Roster links
    CREATE TABLE IF NOT EXISTS team_players (
      team_id    UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
      player_id  UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
      added_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
      PRIMARY KEY (team_id, player_id)
    );

    -- Helpful indexes
    CREATE INDEX IF NOT EXISTS idx_teams_owner ON teams(owner_id);
    CREATE INDEX IF NOT EXISTS idx_team_players_team ON team_players(team_id);
  `);
}
