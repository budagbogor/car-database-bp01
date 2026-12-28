-- =============================================================================
-- 034_create_ai_settings_table.sql
-- Menyimpan konfigurasi Otak AI (Provider, Base URL, API Key, Model, Grounding)
-- serta riwayat ringkas riset AI untuk admin.
-- =============================================================================

CREATE TABLE IF NOT EXISTS ai_settings (
  id               INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  provider         TEXT NOT NULL DEFAULT 'gemini',
  base_url         TEXT NOT NULL DEFAULT 'https://generativelanguage.googleapis.com/v1beta',
  api_key          TEXT NOT NULL DEFAULT '',
  model            TEXT NOT NULL DEFAULT 'gemini-2.5-flash',
  enable_grounding BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at       TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW()
);

INSERT INTO ai_settings (id, provider, base_url, api_key, model, enable_grounding)
VALUES (1, 'gemini', 'https://generativelanguage.googleapis.com/v1beta', '', 'gemini-2.5-flash', TRUE)
ON CONFLICT (id) DO NOTHING;
