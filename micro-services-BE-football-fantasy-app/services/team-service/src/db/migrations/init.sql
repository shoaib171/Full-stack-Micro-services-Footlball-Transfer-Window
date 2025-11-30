
CREATE TABLE IF NOT EXISTS team_players (
  team_id   UUID NOT NULL REFERENCES teams(id)    ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES players(id)  ON DELETE CASCADE,
  added_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (team_id, player_id)
);

-- Helpful indexes
CREATE INDEX IF NOT EXISTS idx_team_players_team   ON team_players(team_id);
CREATE INDEX IF NOT EXISTS idx_team_players_player ON team_players(player_id);
