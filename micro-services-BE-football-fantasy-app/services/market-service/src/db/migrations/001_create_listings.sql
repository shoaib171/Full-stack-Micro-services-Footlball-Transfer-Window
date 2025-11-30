CREATE TABLE IF NOT EXISTS listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_team_id UUID NOT NULL,
  buyer_team_id  UUID NULL,
  player_id      UUID NOT NULL,
  price          NUMERIC(12,2) NOT NULL,
  status         TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','sold','cancelled')),
  seller_team_name TEXT NOT NULL,
  player_name      TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_listings_player_active
  ON listings (player_id)
  WHERE status = 'active';

CREATE INDEX IF NOT EXISTS idx_listings_status ON listings(status);
CREATE INDEX IF NOT EXISTS idx_listings_price  ON listings(price);
CREATE INDEX IF NOT EXISTS idx_listings_team_lower   ON listings (lower(seller_team_name));
CREATE INDEX IF NOT EXISTS idx_listings_player_lower ON listings (lower(player_name));
