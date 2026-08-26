-- =============================================================================
-- 029_standardize_bev_oil_text.sql
-- Standardisasi teks viskositas_oli untuk semua kendaraan BEV
-- Beberapa record lama memakai format berbeda
-- =============================================================================

BEGIN;

-- Standardisasi semua BEV yang masih pakai format lama
UPDATE kendaraan SET
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  updated_at     = NOW()
WHERE (bahan_bakar ILIKE '%listrik%' OR bahan_bakar ILIKE '%BEV%')
  AND viskositas_oli NOT ILIKE '%Tidak Ada%'
  AND viskositas_oli NOT ILIKE '%Tidak Berlaku%'
  AND bahan_bakar NOT ILIKE '%bensin%'
  AND bahan_bakar NOT ILIKE '%diesel%'
  AND bahan_bakar NOT ILIKE '%hybrid%';

COMMIT;
