-- =============================================================================
-- 032_brand_tech_and_parts_overhaul.sql
-- Overhaul Total Akurasi Teknologi Merek ATPM & Part Kompatibel
-- Menghilangkan template generik & kontaminasi lintas merek (Skyactiv, i-VTEC, VVT-i, CRDi)
-- =============================================================================

BEGIN;

-- 1. STANDARISASI BAHAN BAKAR
UPDATE kendaraan SET bahan_bakar = 'Bensin', updated_at = NOW() WHERE bahan_bakar LIKE 'Bensin (MPI%';
UPDATE kendaraan SET bahan_bakar = 'Diesel', updated_at = NOW() WHERE bahan_bakar LIKE 'Diesel (CRDi%';
UPDATE kendaraan SET bahan_bakar = 'Diesel', updated_at = NOW() WHERE model ILIKE '%Taft%' OR id = 6782;
UPDATE kendaraan SET bahan_bakar = 'Bensin', updated_at = NOW() WHERE (model ILIKE '%Stepwgn%' AND merek = 'HONDA') OR id = 6801;
UPDATE kendaraan SET bahan_bakar = 'Bensin', updated_at = NOW() WHERE id = 7139;
UPDATE kendaraan SET bahan_bakar = 'Bensin', updated_at = NOW() WHERE id = 7457;
UPDATE kendaraan SET bahan_bakar = 'Bensin + Listrik (Hybrid HEV / PHEV)', updated_at = NOW() WHERE id = 7079;

COMMIT;
