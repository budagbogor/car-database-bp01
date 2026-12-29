-- =============================================================================
-- 035_create_users_table.sql
-- Tabel autentikasi & manajemen pengguna (role: user, admin, superadmin)
-- =============================================================================

CREATE TABLE IF NOT EXISTS app_users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin', 'superadmin')),
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  last_login    TIMESTAMP WITHOUT TIME ZONE,
  created_at    TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
  updated_at    TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_app_users_email ON app_users (LOWER(email));
