-- =============================================================================
-- 033_add_coolant_and_traction_battery.sql
-- Menambahkan kolom tipe_coolant, kapasitas_coolant, dan baterai_traksi
-- pada tabel kendaraan untuk melengkapi spesifikasi sistem pendingin & EV/Hybrid.
-- =============================================================================

ALTER TABLE kendaraan ADD COLUMN IF NOT EXISTS tipe_coolant TEXT;
ALTER TABLE kendaraan ADD COLUMN IF NOT EXISTS kapasitas_coolant TEXT;
ALTER TABLE kendaraan ADD COLUMN IF NOT EXISTS baterai_traksi TEXT;
