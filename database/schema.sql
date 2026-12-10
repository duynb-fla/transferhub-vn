-- Lược đồ PostgreSQL đề xuất cho các giai đoạn tiếp theo.
-- Chưa được kết nối với máy chủ trong bản nền tảng hiện tại.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE app_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  display_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE data_sources (
  id BIGSERIAL PRIMARY KEY,
  provider TEXT NOT NULL,
  provider_record_id TEXT,
  license_reference TEXT,
  updated_at TIMESTAMPTZ,
  raw_metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  UNIQUE(provider, provider_record_id)
);

CREATE TABLE players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id BIGINT REFERENCES data_sources(id),
  full_name TEXT NOT NULL,
  nationality TEXT,
  birth_date DATE,
  primary_position TEXT,
  secondary_positions TEXT[] NOT NULL DEFAULT '{}',
  preferred_foot TEXT,
  height_cm SMALLINT,
  photo_url TEXT,
  real_world_verified BOOLEAN NOT NULL DEFAULT false,
  verification_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE clubs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id BIGINT REFERENCES data_sources(id),
  official_name TEXT NOT NULL,
  country TEXT,
  logo_url TEXT,
  stadium_name TEXT,
  real_world_verified BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE competitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id BIGINT REFERENCES data_sources(id),
  official_name TEXT NOT NULL,
  country TEXT,
  competition_type TEXT,
  season_label TEXT,
  real_world_verified BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE career_saves (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  save_name TEXT NOT NULL,
  current_date DATE NOT NULL,
  season_label TEXT NOT NULL,
  state JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE career_clubs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id UUID NOT NULL REFERENCES career_saves(id) ON DELETE CASCADE,
  source_club_id UUID REFERENCES clubs(id),
  custom_name TEXT,
  is_legendary_club BOOLEAN NOT NULL DEFAULT false,
  budget_simulated NUMERIC(20,2) NOT NULL DEFAULT 0,
  wage_budget_simulated NUMERIC(20,2) NOT NULL DEFAULT 0,
  stadium_capacity_simulated INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE career_rosters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  career_club_id UUID NOT NULL REFERENCES career_clubs(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES players(id),
  squad_status TEXT NOT NULL,
  shirt_number SMALLINT,
  assigned_position TEXT,
  game_rating SMALLINT,
  prime_edition BOOLEAN NOT NULL DEFAULT false,
  UNIQUE(career_club_id, player_id)
);

CREATE TABLE player_real_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL REFERENCES players(id),
  competition_id UUID REFERENCES competitions(id),
  season_label TEXT NOT NULL,
  appearances INTEGER,
  starts INTEGER,
  minutes INTEGER,
  goals INTEGER,
  assists INTEGER,
  clean_sheets INTEGER,
  yellow_cards INTEGER,
  red_cards INTEGER,
  source_id BIGINT REFERENCES data_sources(id),
  verified_at TIMESTAMPTZ,
  UNIQUE(player_id, competition_id, season_label, source_id)
);

CREATE TABLE simulated_matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id UUID NOT NULL REFERENCES career_saves(id) ON DELETE CASCADE,
  home_club_id UUID REFERENCES career_clubs(id),
  away_club_id UUID REFERENCES career_clubs(id),
  played_at DATE,
  home_score SMALLINT NOT NULL DEFAULT 0,
  away_score SMALLINT NOT NULL DEFAULT 0,
  is_simulated BOOLEAN NOT NULL DEFAULT true,
  event_log JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE transfer_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id UUID NOT NULL REFERENCES career_saves(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES players(id),
  from_club_id UUID REFERENCES career_clubs(id),
  to_club_id UUID REFERENCES career_clubs(id),
  fee_simulated NUMERIC(20,2) NOT NULL DEFAULT 0,
  wage_simulated NUMERIC(20,2) NOT NULL DEFAULT 0,
  contract_seasons SMALLINT,
  is_real_world_record BOOLEAN NOT NULL DEFAULT false,
  source_id BIGINT REFERENCES data_sources(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE scout_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id UUID NOT NULL REFERENCES career_saves(id) ON DELETE CASCADE,
  country TEXT,
  target_position TEXT,
  age_min SMALLINT,
  age_max SMALLINT,
  budget_simulated NUMERIC(20,2),
  target_type TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
);

CREATE TABLE stadium_upgrades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  career_club_id UUID NOT NULL REFERENCES career_clubs(id) ON DELETE CASCADE,
  upgrade_type TEXT NOT NULL,
  level SMALLINT NOT NULL DEFAULT 1,
  cost_simulated NUMERIC(20,2) NOT NULL DEFAULT 0,
  completed_at DATE
);

CREATE INDEX idx_players_name ON players USING GIN (to_tsvector('simple', full_name));
CREATE INDEX idx_real_stats_player_season ON player_real_stats(player_id, season_label);
CREATE INDEX idx_career_saves_user ON career_saves(user_id, updated_at DESC);
