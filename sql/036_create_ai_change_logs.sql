-- 036_create_ai_change_logs.sql
-- Tabel audit untuk mencatat setiap perubahan database inisiatif BOA AI Assistant
-- agar Super Admin dapat meninjau, mengkonfirmasi, atau membatalkan (rollback).

CREATE TABLE IF NOT EXISTS ai_change_logs (
  id                SERIAL PRIMARY KEY,
  kendaraan_id      INTEGER REFERENCES kendaraan(id) ON DELETE SET NULL,
  merek             VARCHAR(100) NOT NULL,
  model             VARCHAR(255) NOT NULL,
  tahun             VARCHAR(100),
  action            VARCHAR(30)  NOT NULL DEFAULT 'UPDATE',
  confidence        INTEGER      NOT NULL DEFAULT 0,
  reason            TEXT         NOT NULL,
  sources           JSONB        DEFAULT '[]'::jsonb,
  old_values        JSONB        NOT NULL DEFAULT '{}'::jsonb,
  new_values        JSONB        NOT NULL DEFAULT '{}'::jsonb,
  triggered_by_user VARCHAR(150),
  user_question     TEXT,
  status            VARCHAR(20)  NOT NULL DEFAULT 'auto_applied', -- auto_applied | confirmed | reverted
  reviewed_by       VARCHAR(150),
  reviewed_at       TIMESTAMPTZ,
  created_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ai_change_logs_status ON ai_change_logs(status);
CREATE INDEX IF NOT EXISTS idx_ai_change_logs_created ON ai_change_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_change_logs_kendaraan ON ai_change_logs(kendaraan_id);
