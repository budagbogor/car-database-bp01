-- =============================================================================
-- 028_fix_ev_hybrid_data.sql
-- Perbaikan menyeluruh data kendaraan BEV (Listrik) dan Hybrid
-- Masalah: Banyak kendaraan EV/Hybrid memiliki data oli mesin ICE yang salah
--          dan ada baris placeholder 'Kategori'/'TOTAL' yang bukan model nyata.
-- Dibuat: 2026-08-26
-- =============================================================================

BEGIN;

-- =============================================================================
-- STEP 1: HAPUS BARIS PLACEHOLDER (bukan kendaraan nyata)
-- =============================================================================
DELETE FROM kendaraan WHERE model IN ('Kategori', 'TOTAL');

-- =============================================================================
-- STEP 2: FIX SEMUA KENDARAAN PURE BEV (Listrik Murni)
-- Yang punya bahan_bakar = "Bensin" atau data oli mesin ICE yang salah
-- BEV tidak punya mesin ICE → tidak perlu viskositas_oli, kapasitas_oli, kode mesin ICE
-- =============================================================================

-- Konstanta BEV yang akan digunakan:
-- bahan_bakar      → 'Listrik (BEV)'
-- kode_mesin       → spesifik per model (motor listrik)
-- kapasitas_cc     → 'N/A (Motor Listrik)'
-- viskositas_oli   → 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin'
-- standar_oli      → 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal'
-- kapasitas_oli    → 'Tidak Ada — BEV tidak memiliki oli mesin'

-- ─────────────────────────────────────────────────────────────────────────────
-- AION (GAC AION) — semua model adalah BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM (Permanent Magnet Synchronous Motor) — 135 kW / 180 kW (tergantung varian)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Gear Oil SAE 75W-85 GL-4 (AION spec) — Kapasitas: ±1.5 L + Pendingin Inverter (G48 OAT Coolant)',
  oli_transmisi  = 'SAE 75W-85 GL-4 EV Grade (AION OEM Spec) — Kapasitas: ±1.5 L | Pendingin Inverter: G48 OAT Ready Mix (biru/oranye — jangan campur warna)',
  updated_at     = NOW()
WHERE merek ILIKE '%AION%' AND model NOT IN ('Kategori','TOTAL');

-- AION S Plus spesifik
UPDATE kendaraan SET
  model          = 'AION S Plus',
  kode_mesin     = 'PMSM 135 kW (LFP 72.8 kWh) / 150 kW (NMC 80 kWh)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 EV — Kapasitas: 1.5 L | Baterai LFP 72.8 kWh atau NMC 80 kWh',
  oli_transmisi  = 'SAE 75W-85 GL-4 EV Grade — Kapasitas: 1.5 L | G48 OAT Coolant Ready Mix (pendingin inverter + motor)',
  updated_at     = NOW()
WHERE id = 7593;

-- AION Y Plus
UPDATE kendaraan SET
  model          = 'AION Y Plus',
  kode_mesin     = 'PMSM 70 kW (SR) / 150 kW (LR) — Baterai LFP 37.9 kWh (SR) / 68 kWh (LR)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 EV — Kapasitas: 1.3 L | Baterai LFP 37.9–68 kWh',
  oli_transmisi  = 'SAE 75W-85 GL-4 EV Grade — Kapasitas: 1.3 L | G48 OAT Coolant Ready Mix',
  updated_at     = NOW()
WHERE id = 7595;

-- AION LX Plus
UPDATE kendaraan SET
  model          = 'AION LX Plus',
  kode_mesin     = 'PMSM Dual Motor AWD 250 kW — Baterai LFP 90 kWh / NMC 144 kWh (Hyper model)',
  detail_transmisi = 'Single-Speed Reduction Gear (x2 AWD) — SAE 75W-85 GL-4 EV — Kapasitas: 1.5 L × 2 | Baterai LFP 90 kWh / NMC 144 kWh',
  oli_transmisi  = 'SAE 75W-85 GL-4 EV Grade — Kapasitas: 1.5 L per axle (3.0 L total AWD) | G48 OAT Coolant Ready Mix',
  updated_at     = NOW()
WHERE id = 7596;

-- AION V Plus
UPDATE kendaraan SET
  model          = 'AION V Plus',
  kode_mesin     = 'PMSM 150 kW RWD — Baterai LFP 76.9 kWh / NMC 92.2 kWh',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 EV — Kapasitas: 1.5 L | Baterai LFP 76.9 kWh',
  oli_transmisi  = 'SAE 75W-85 GL-4 EV Grade — Kapasitas: 1.5 L | G48 OAT Coolant Ready Mix',
  updated_at     = NOW()
WHERE id = 7594;

-- ─────────────────────────────────────────────────────────────────────────────
-- BYD — semua model di database adalah BEV (kecuali yang sudah benar)
-- ─────────────────────────────────────────────────────────────────────────────
-- BYD Atto 3
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW (Blade LFP 49.9 kWh SR) / 201 kW (Blade LFP 60.5 kWh LR)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — BYD EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: 1.4 L | Baterai Blade LFP 49.9–60.5 kWh',
  oli_transmisi  = 'BYD EV Reducer Oil SAE 75W-90 GL-4 (atau ekuivalen Shell Spirax S6 AXME 75W-90) — Kapasitas: 1.4 L | Coolant: BYD OAT G12+ Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%BYD%' AND model ILIKE '%Atto 3%';

-- BYD Seal
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM RWD 150 kW (Blade LFP 61.4 kWh) / AWD 230 kW+160 kW (Blade LFP 82.5 kWh)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — BYD EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: 1.4 L (RWD) / 2.8 L (AWD) | Baterai Blade LFP 61.4–82.5 kWh',
  oli_transmisi  = 'BYD EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: 1.4 L (RWD) / 2.8 L total (AWD) | Coolant: BYD OAT G12+ Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%BYD%' AND model ILIKE '%Seal%';

-- BYD Dolphin
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 70 kW (SR) / 150 kW (LR) — Baterai Blade LFP 38.9 kWh (SR) / 60.5 kWh (LR)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — BYD EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: 1.2 L | Baterai Blade LFP 38.9–60.5 kWh',
  oli_transmisi  = 'BYD EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: 1.2 L | Coolant: BYD OAT G12+ Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%BYD%' AND model ILIKE '%Dolphin%';

-- BYD Sealion (semua varian EV)
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150–230 kW (RWD/AWD) — Baterai Blade LFP 71.8–82.5 kWh',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — BYD EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: 1.4 L (RWD) | Baterai Blade LFP 71.8–82.5 kWh',
  oli_transmisi  = 'BYD EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: 1.4 L | Coolant: BYD OAT G12+ Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%BYD%' AND (model ILIKE '%Sealion%' OR model ILIKE '%Sea Lion%');

-- BYD M6 (MPV listrik)
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW — Baterai Blade LFP 71.8 kWh',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — BYD EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: 1.4 L | Baterai Blade LFP 71.8 kWh',
  oli_transmisi  = 'BYD EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: 1.4 L | Coolant: BYD OAT G12+ Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%BYD%' AND model ILIKE '%M6%';

-- ─────────────────────────────────────────────────────────────────────────────
-- WULING Air EV, BinguoEV, Cloud EV — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 30 kW (Standard Range) / 50 kW (Long Range)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Reducer Gear Oil SAE 75W-85 GL-4 — Kapasitas: ±0.8 L | Baterai LFP 17.3 kWh (SR) / 26.5 kWh (LR)',
  oli_transmisi  = 'Reducer Gear Oil SAE 75W-85 GL-4 (Wuling spec) — Kapasitas: ±0.8 L | Coolant: OAT G48 Ready Mix (pendingin baterai)',
  updated_at     = NOW()
WHERE merek ILIKE '%Wuling%' AND model ILIKE '%Air EV%';

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 50 kW (SR) / 75 kW (LR/PR) — Baterai LFP 31.9 kWh (SR) / 37.9 kWh (LR/PR)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Reducer Gear Oil SAE 75W-85 GL-4 — Kapasitas: ±1.0 L | Baterai LFP 31.9–37.9 kWh',
  oli_transmisi  = 'Reducer Gear Oil SAE 75W-85 GL-4 (Wuling spec) — Kapasitas: ±1.0 L | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%Wuling%' AND model ILIKE '%BinguoEV%';

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 80 kW — Baterai LFP 50.6 kWh',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Reducer Gear Oil SAE 75W-85 GL-4 — Kapasitas: ±1.0 L | Baterai LFP 50.6 kWh',
  oli_transmisi  = 'Reducer Gear Oil SAE 75W-85 GL-4 (Wuling spec) — Kapasitas: ±1.0 L | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%Wuling%' AND model ILIKE '%Cloud EV%';

-- ─────────────────────────────────────────────────────────────────────────────
-- HYUNDAI IONIQ 5 & IONIQ 6 — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 160 kW RWD (NMC 72.6 kWh) / AWD 225 kW (NMC 77.4 kWh)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Hyundai/Kia EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: 2.0 L | Baterai NMC 72.6–77.4 kWh',
  oli_transmisi  = 'Hyundai/Kia EV Reducer Oil SAE 75W-85 GL-4 (Hyundai OEM: 00232-19013) — Kapasitas: 2.0 L (RWD) / 4.0 L total (AWD) | Coolant: Hyundai OAT G13 Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%Hyundai%' AND model ILIKE '%IONIQ 5%';

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 168 kW RWD (NMC 77.4 kWh) / AWD 239 kW (NMC 77.4 kWh)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Hyundai/Kia EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: 2.0 L | Baterai NMC 77.4 kWh',
  oli_transmisi  = 'Hyundai/Kia EV Reducer Oil SAE 75W-85 GL-4 (Hyundai OEM: 00232-19013) — Kapasitas: 2.0 L (RWD) / 4.0 L total (AWD) | Coolant: Hyundai OAT G13 Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%Hyundai%' AND model ILIKE '%IONIQ 6%';

-- ─────────────────────────────────────────────────────────────────────────────
-- KIA EV6 & EV9 — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 168 kW RWD (NMC 77.4 kWh) / AWD 239 kW (NMC 77.4 kWh) — Platform E-GMP',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Hyundai/Kia EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: 2.0 L | Baterai NMC 77.4 kWh',
  oli_transmisi  = 'Hyundai/Kia EV Reducer Oil SAE 75W-85 GL-4 (KIA OEM: 00232-19013) — Kapasitas: 2.0 L (RWD) / 4.0 L total (AWD) | Coolant: OAT G13 Ready Mix',
  updated_at     = NOW()
WHERE id = 6360; -- KIA EV6

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 160 kW + 160 kW (NMC 99.8 kWh) — Platform E-GMP',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Hyundai/Kia EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: 4.0 L total (AWD) | Baterai NMC 99.8 kWh',
  oli_transmisi  = 'Hyundai/Kia EV Reducer Oil SAE 75W-85 GL-4 (KIA OEM: 00232-19013) — Kapasitas: 4.0 L total (AWD) | Coolant: OAT G13 Ready Mix',
  updated_at     = NOW()
WHERE id = 6361; -- KIA EV9

-- ─────────────────────────────────────────────────────────────────────────────
-- MERCEDES EQ-series — semua Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 140 kW RWD (NMC 66.5 kWh) — Platform MEA',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Mercedes EV Reducer Oil Spec 236.21 SAE 75W-90 — Kapasitas: ±1.5 L | Baterai NMC 66.5 kWh',
  oli_transmisi  = 'Mercedes-Benz Spec 236.21 SAE 75W-90 (atau Shell Spirax S6 AXME 75W-90) — Kapasitas: ±1.5 L | Coolant: Mercedes OAT MB325.6 Ready Mix',
  updated_at     = NOW()
WHERE id = 7315; -- EQA 250

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 140 kW RWD (NMC 66.5 kWh) / AWD 168 kW — Platform MEA',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Mercedes EV Reducer Oil Spec 236.21 SAE 75W-90 — Kapasitas: ±1.5 L | Baterai NMC 66.5 kWh',
  oli_transmisi  = 'Mercedes-Benz Spec 236.21 SAE 75W-90 — Kapasitas: ±1.5 L (RWD) / 3.0 L (AWD) | Coolant: Mercedes OAT MB325.6 Ready Mix',
  updated_at     = NOW()
WHERE id = 7316; -- EQB 250

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 215 kW RWD (NMC 90.6 kWh) / AWD 292 kW — Platform EVA2',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Mercedes EV Reducer Oil Spec 236.21 SAE 75W-90 — Kapasitas: ±2.0 L | Baterai NMC 90.6 kWh',
  oli_transmisi  = 'Mercedes-Benz Spec 236.21 SAE 75W-90 — Kapasitas: ±2.0 L | Coolant: Mercedes OAT MB325.6 Ready Mix',
  updated_at     = NOW()
WHERE id = 7317; -- EQE 350

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 215 kW + 215 kW (NMC 90.6 kWh) — Platform EVA2',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Mercedes EV Reducer Oil Spec 236.21 SAE 75W-90 — Kapasitas: ±4.0 L (AWD) | Baterai NMC 90.6 kWh',
  oli_transmisi  = 'Mercedes-Benz Spec 236.21 SAE 75W-90 — Kapasitas: ±4.0 L total (AWD) | Coolant: Mercedes OAT MB325.6 Ready Mix',
  updated_at     = NOW()
WHERE id = 7318; -- EQE SUV

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 245 kW RWD (NMC 107.8 kWh) / AWD 484 kW — Platform EVA2',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Mercedes EV Reducer Oil Spec 236.21 SAE 75W-90 — Kapasitas: ±2.0 L | Baterai NMC 107.8 kWh',
  oli_transmisi  = 'Mercedes-Benz Spec 236.21 SAE 75W-90 — Kapasitas: ±2.0 L (RWD) / 4.0 L (AMG AWD) | Coolant: Mercedes OAT MB325.6 Ready Mix',
  updated_at     = NOW()
WHERE id = 7319; -- EQS 450+

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 265 kW + 265 kW (NMC 107.8 kWh) — Platform EVA2',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Mercedes EV Reducer Oil Spec 236.21 SAE 75W-90 — Kapasitas: ±4.0 L total (AWD) | Baterai NMC 107.8 kWh',
  oli_transmisi  = 'Mercedes-Benz Spec 236.21 SAE 75W-90 — Kapasitas: ±4.0 L total (AWD) | Coolant: Mercedes OAT MB325.6 Ready Mix',
  updated_at     = NOW()
WHERE id = 7320; -- EQS SUV

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 432 kW (NMC 116 kWh) — Platform EV G-Class',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'EV Axle Drive (4 Motor Individual Wheel — G-Turn capable)',
  detail_transmisi = 'EV Axle Drive 4-Motor — Mercedes EV Reducer Oil Spec 236.21 SAE 75W-90 — Kapasitas: ±4.0 L total | Baterai NMC 116 kWh',
  oli_transmisi  = 'Mercedes-Benz Spec 236.21 SAE 75W-90 — Kapasitas: ±4.0 L total (4 motor axle) | Coolant: Mercedes OAT MB325.6 Ready Mix',
  updated_at     = NOW()
WHERE id = 7321; -- G 580

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 484 kW (NMC 107.8 kWh) — Maybach EQS SUV Platform EVA2',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Mercedes EV Reducer Oil Spec 236.21 SAE 75W-90 — Kapasitas: ±4.0 L total (AWD) | Baterai NMC 107.8 kWh',
  oli_transmisi  = 'Mercedes-Benz Spec 236.21 SAE 75W-90 — Kapasitas: ±4.0 L total (AWD) | Coolant: Mercedes OAT MB325.6 Ready Mix',
  updated_at     = NOW()
WHERE id = 7322; -- Mercedes-Maybach EQS SUV

-- ─────────────────────────────────────────────────────────────────────────────
-- MG EV Series — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
-- MG 4 EV / MG4 EV
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 125 kW (NMC 51 kWh SR) / 150 kW (NMC 64 kWh LR) / AWD 250 kW (Trophy 64 kWh)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — MG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 51–64 kWh',
  oli_transmisi  = 'MG EV Reducer Oil SAE 75W-85 GL-4 (atau Shell Spirax S6 AXME 75W-85) — Kapasitas: ±1.5 L | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%MG%' AND (id = 6368 OR id = 7394); -- MG 4 EV / MG4 EV

-- MG ZS EV
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 115 kW (NMC 51 kWh SR) / 130 kW (NMC 72.6 kWh LR)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — MG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.2 L | Baterai NMC 51–72.6 kWh',
  oli_transmisi  = 'MG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.2 L | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE id = 7395; -- MG ZS EV

-- MG S5 EV
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW — Baterai NMC 64 kWh',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — MG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 64 kWh',
  oli_transmisi  = 'MG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE id = 7396; -- MG S5 EV

-- MG Cyberster (EV Sport)
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 375 kW (NMC 77 kWh) — Platform BEV Sportscar',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear (AWD Dual Motor) — MG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±3.0 L total (AWD) | Baterai NMC 77 kWh',
  oli_transmisi  = 'MG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±3.0 L total (AWD) | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE id = 7397; -- MG Cyberster

-- MG Maxus 9 EV
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW — Baterai NMC 90 kWh (MPV EV 7-seat)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — MG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 90 kWh',
  oli_transmisi  = 'MG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE id = 7398; -- MG Maxus 9 EV

-- ─────────────────────────────────────────────────────────────────────────────
-- MINI Electric (Cooper SE) — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 135 kW (NMC 28.9 kWh Gen1) / 160 kW (NMC 40.7 kWh Gen2 Cooper E)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — MINI/BMW EV Reducer Oil Spec GS7000-6 SAE 75W-90 — Kapasitas: ±1.0 L | Baterai NMC 28.9–40.7 kWh',
  oli_transmisi  = 'BMW/MINI EV Reducer Oil Spec GS7000-6 SAE 75W-90 (BMW OEM 83 22 0 440 214) — Kapasitas: ±1.0 L | Coolant: BMW HOAT OAT Ready Mix (MINI Blue)',
  updated_at     = NOW()
WHERE id = 6451; -- MINI Electric

-- ─────────────────────────────────────────────────────────────────────────────
-- NETA EV Series — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM (sesuai varian — 70–150 kW) — Baterai LFP/NMC (sesuai model)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — NETA EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Coolant: G48 OAT Ready Mix',
  oli_transmisi  = 'SAE 75W-85 GL-4 EV Grade (Neta spec) — Kapasitas: ±1.5 L | Pendingin Inverter: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%NETA%' AND model NOT IN ('Kategori','TOTAL');

-- NETA V-II spesifik
UPDATE kendaraan SET kode_mesin = 'PMSM 70 kW — Baterai LFP 40.7 kWh', detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±1.2 L | Baterai LFP 40.7 kWh', updated_at = NOW() WHERE id = 7607;
-- NETA X spesifik
UPDATE kendaraan SET kode_mesin = 'PMSM 150 kW (SR) / AWD 210 kW (LR) — Baterai NMC 60.2–77.1 kWh', detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 60.2–77.1 kWh', updated_at = NOW() WHERE id = 7608;
-- NETA S spesifik
UPDATE kendaraan SET kode_mesin = 'PMSM AWD 340 kW (NMC 78.7 kWh) / Range Extender EREV 1.0T + 150 kW PHEV', detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 78.7 kWh (BEV) / 45 kWh PHEV', updated_at = NOW() WHERE id = 7609;
-- NETA GT spesifik
UPDATE kendaraan SET kode_mesin = 'PMSM AWD 340 kW (NMC 78.7 kWh) — Sport BEV', detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±3.0 L (AWD) | Baterai NMC 78.7 kWh', updated_at = NOW() WHERE id = 7610;

-- ─────────────────────────────────────────────────────────────────────────────
-- TOYOTA bZ4X & Hilux Rangga EV — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW RWD (NMC 71.4 kWh) / AWD 160 kW+80 kW (NMC 72.8 kWh)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Toyota EV Reducer Oil Toyota Genuine Gear Oil LF 75W SAE 75W — Kapasitas: ±1.5 L | Baterai NMC 71.4–72.8 kWh',
  oli_transmisi  = 'Toyota Genuine Gear Oil LF 75W (Toyota OEM 08885-02506) — Kapasitas: ±1.5 L (RWD) / 3.0 L (AWD) | Coolant: Toyota SLLC2 (merah muda) Ready Mix',
  updated_at     = NOW()
WHERE id IN (6716, 6717); -- Toyota bZ4X & bZ4X Touring

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW — Baterai LFP (kapasitas menyusul — masih dalam tahap produksi 2025)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Toyota EV Reducer Oil SAE 75W — Kapasitas: TBA (masih tahap pre-launch) | Baterai LFP',
  oli_transmisi  = 'Toyota Genuine Gear Oil LF 75W (Toyota OEM) — Kapasitas: TBA | Coolant: Toyota SLLC2 Ready Mix',
  updated_at     = NOW()
WHERE id = 6765; -- Hilux Rangga EV

-- ─────────────────────────────────────────────────────────────────────────────
-- VOLKSWAGEN ID. Buzz — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW RWD (NMC 77 kWh) / AWD 250 kW (NMC 86 kWh LWB)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — VW EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: ±1.8 L | Baterai NMC 77–86 kWh',
  oli_transmisi  = 'VW/Audi EV Reducer Oil SAE 75W-90 GL-4 (VW G 060 577 A1 spec) — Kapasitas: ±1.8 L (RWD) / 3.6 L (AWD) | Coolant: VW G13 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7528; -- VW ID. Buzz

-- ─────────────────────────────────────────────────────────────────────────────
-- VOLVO EV Series (EX30, EX40/EC40, EX90, ES90) — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 200 kW RWD (NMC 51 kWh SR) / AWD 315 kW (NMC 69 kWh LR)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Volvo EV Gear Oil (Volvo OEM spec) SAE 75W-90 GL-4 — Kapasitas: ±1.2 L | Baterai NMC 51–69 kWh',
  oli_transmisi  = 'Volvo EV Gear Oil SAE 75W-90 GL-4 (Volvo OEM 31699350) — Kapasitas: ±1.2 L (RWD) / 2.4 L (AWD) | Coolant: Volvo OAT (ungu/lila) Ready Mix',
  updated_at     = NOW()
WHERE id = 7504; -- Volvo EX30

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW RWD (NMC 69 kWh) / AWD 300 kW (NMC 82 kWh)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Volvo EV Gear Oil SAE 75W-90 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 69–82 kWh',
  oli_transmisi  = 'Volvo EV Gear Oil SAE 75W-90 GL-4 (Volvo OEM 31699350) — Kapasitas: ±1.5 L (RWD) / 3.0 L (AWD) | Coolant: Volvo OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7505; -- Volvo EX40 (XC40 Recharge)

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 300 kW (NMC 69 kWh) — Platform CMA EV',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Volvo EV Gear Oil SAE 75W-90 GL-4 — Kapasitas: ±3.0 L (AWD) | Baterai NMC 69 kWh',
  oli_transmisi  = 'Volvo EV Gear Oil SAE 75W-90 GL-4 (Volvo OEM 31699350) — Kapasitas: ±3.0 L (AWD) | Coolant: Volvo OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7506; -- Volvo EC40

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 380 kW (NMC 111 kWh) / Pure Range 252 kW (NMC 111 kWh)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Volvo EV Gear Oil SAE 75W-90 GL-4 — Kapasitas: ±4.0 L total (AWD) | Baterai NMC 111 kWh',
  oli_transmisi  = 'Volvo EV Gear Oil SAE 75W-90 GL-4 (Volvo OEM 31699350) — Kapasitas: ±4.0 L total (AWD) | Coolant: Volvo OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7507; -- Volvo EX90

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM RWD 205 kW / AWD 370 kW (NMC 100 kWh) — Platform SPA3',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Volvo EV Gear Oil SAE 75W-90 GL-4 — Kapasitas: ±2.0 L (RWD) / 4.0 L (AWD) | Baterai NMC 100 kWh',
  oli_transmisi  = 'Volvo EV Gear Oil SAE 75W-90 GL-4 (Volvo OEM 31699350) — Kapasitas: ±2.0 L (RWD) / 4.0 L (AWD) | Coolant: Volvo OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7511; -- Volvo ES90

-- ─────────────────────────────────────────────────────────────────────────────
-- SUBARU Solterra — Pure BEV (platform bZ4X)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 160 kW + 80 kW (NMC 72.8 kWh) — Platform e-Subaru Global (≡ Toyota bZ4X)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Subaru/Toyota EV Reducer Oil SAE 75W — Kapasitas: ±3.0 L total (AWD) | Baterai NMC 72.8 kWh',
  oli_transmisi  = 'Subaru EV Reducer Oil atau Toyota Genuine Gear Oil LF 75W — Kapasitas: ±3.0 L total (AWD) | Coolant: Subaru Super Coolant (merah)',
  updated_at     = NOW()
WHERE id = 7497; -- Subaru Solterra

-- ─────────────────────────────────────────────────────────────────────────────
-- RENAULT EV — Megane E-Tech, Zoe, Twizy
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 160 kW (NMC 60 kWh) — Platform CMF-EV',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Renault EV Reducer Oil ELF Tranself EV SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 60 kWh',
  oli_transmisi  = 'ELF Tranself EV FE 75W-85 GL-4 (Renault OEM spec) — Kapasitas: ±1.5 L | Coolant: Renault Glaceol RX Type D (azur)',
  updated_at     = NOW()
WHERE id = 7460; -- Renault Megane E-Tech

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'Permanent Magnet Motor 5.5 kW (quadricycle EV — bukan kendaraan kategori mobil penumpang)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Direct Drive (EV)',
  detail_transmisi = 'Single-Speed Direct Drive — Pelumas Gearbox Renault ELF 75W-80 — Kapasitas: ±0.5 L | Baterai LFP 6.1 kWh',
  oli_transmisi  = 'Renault ELF 75W-80 (gearbox quadricycle) — Kapasitas: ±0.5 L | Coolant: Air distilasi (pendingin udara)',
  updated_at     = NOW()
WHERE id = 7461; -- Renault Twizy

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 100 kW (NMC 52 kWh — ZE50) — Platform Z.E.',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — ELF Tranself EV FE 75W-85 GL-4 — Kapasitas: ±1.2 L | Baterai NMC 52 kWh (ZE50)',
  oli_transmisi  = 'ELF Tranself EV FE 75W-85 GL-4 (Renault OEM spec) — Kapasitas: ±1.2 L | Coolant: Renault Glaceol RX Type D',
  updated_at     = NOW()
WHERE id = 7462; -- Renault Zoe

-- ─────────────────────────────────────────────────────────────────────────────
-- smart EV (#1, #2, #3, #5) — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 200–315 kW (NMC 49–66 kWh — sesuai varian) — Platform SEA (Geely-Daimler JV)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — smart EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 49–66 kWh',
  oli_transmisi  = 'smart EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L (RWD) / 3.0 L (AWD) | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%smart%' AND model ILIKE '%#%';

-- ─────────────────────────────────────────────────────────────────────────────
-- XPENG G6, G6 AWD, X9 — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 218 kW RWD (NMC 87.5 kWh) / AWD 315 kW (NMC 87.5 kWh) — Platform SEPA2.0',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — XPENG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±2.0 L | Baterai NMC 87.5 kWh',
  oli_transmisi  = 'XPENG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±2.0 L (RWD) / 4.0 L (AWD) | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE id IN (7637, 7638); -- Xpeng G6, G6 AWD

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 422 kW (NMC 101.5 kWh) — Platform SEPA2.0 MPV EV 7-seat',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear (AWD Dual Motor) — XPENG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±4.0 L total (AWD) | Baterai NMC 101.5 kWh',
  oli_transmisi  = 'XPENG EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±4.0 L total (AWD) | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE id = 7639; -- Xpeng X9

-- ─────────────────────────────────────────────────────────────────────────────
-- LEAPMOTOR B10, C10 — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 95 kW (LFP 38.6 kWh) — Leapmotor Central Integrated Super Electric (CISE)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±1.2 L | Baterai LFP 38.6 kWh',
  oli_transmisi  = 'Leapmotor EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.2 L | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7648; -- Leapmotor B10

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW RWD (NMC 69.9 kWh) / AWD 210 kW (NMC 69.9 kWh)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±1.5 L (RWD) / 3.0 L (AWD) | Baterai NMC 69.9 kWh',
  oli_transmisi  = 'Leapmotor EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L (RWD) / 3.0 L (AWD) | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7649; -- Leapmotor C10

-- ─────────────────────────────────────────────────────────────────────────────
-- MAXUS MIFA 7, MIFA 9 — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW RWD (NMC 90 kWh) — MPV EV',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — MAXUS EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 90 kWh',
  oli_transmisi  = 'MAXUS EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7613; -- MAXUS MIFA 7

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 180 kW RWD / AWD (NMC 120 kWh) — Premium MPV EV 9-seat',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — MAXUS EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 120 kWh',
  oli_transmisi  = 'MAXUS EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L (RWD) / 3.0 L (AWD) | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7614; -- MAXUS MIFA 9

-- ─────────────────────────────────────────────────────────────────────────────
-- VinFast EV — fix yang masih salah bahan_bakar (VF 3, VF 5, VF 6, VF e34, VF MPV 7)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 42.5 kW (LFP 15.1 kWh) — City EV A-segment',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±0.8 L | Baterai LFP 15.1 kWh',
  oli_transmisi  = 'VinFast EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±0.8 L | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7580; -- VinFast VF 3

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 103 kW (LFP 37.3 kWh SR) / 130 kW (NMC 51.4 kWh LR)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±1.2 L | Baterai LFP 37.3 kWh / NMC 51.4 kWh',
  oli_transmisi  = 'VinFast EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.2 L | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7581; -- VinFast VF 5

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 150 kW RWD (NMC 59.6 kWh SR) / AWD 201 kW (NMC 76 kWh LR)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Baterai NMC 59.6–76 kWh',
  oli_transmisi  = 'VinFast EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7583; -- VinFast VF 6

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 110 kW (LFP 42 kWh) / AWD 160 kW (NMC 42 kWh) — VinFast VF e34',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±1.2 L | Baterai LFP 42 kWh',
  oli_transmisi  = 'VinFast EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.2 L | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7582; -- VinFast VF e34

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 300 kW (NMC 103.6 kWh) — MPV EV 7-seat',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±4.0 L total (AWD) | Baterai NMC 103.6 kWh',
  oli_transmisi  = 'VinFast EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±4.0 L total (AWD) | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7585; -- VinFast VF MPV 7

-- ─────────────────────────────────────────────────────────────────────────────
-- POLYTRON G3, G3+ — Pure BEV (Indonesia EV startup)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM (spesifikasi resmi belum dipublikasi — prototype 2024) — Baterai LFP (estimasi 30–40 kWh)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 (estimasi) — Spesifikasi final menunggu produksi massal',
  oli_transmisi  = 'Reducer Oil SAE 75W-85 GL-4 (estimasi — spec belum rilis resmi) | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%Polytron%';

-- ─────────────────────────────────────────────────────────────────────────────
-- Lepas EV (E4 EV, E6 EV, L8) — Pure BEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM (spesifikasi resmi menyusul — kendaraan EV asal Indonesia/China)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: TBA (cek manual)',
  oli_transmisi  = 'Reducer Oil SAE 75W-85 GL-4 — Kapasitas: TBA | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%Lepas%';

-- ─────────────────────────────────────────────────────────────────────────────
-- BAIC EV Series
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM (sesuai model BAIC EV — spesifikasi resmi untuk pasar Indonesia)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Coolant: G48 OAT Ready Mix',
  oli_transmisi  = 'BAIC EV Reducer Oil SAE 75W-85 GL-4 — Kapasitas: ±1.5 L | Coolant: G48 OAT Ready Mix',
  updated_at     = NOW()
WHERE merek ILIKE '%BAIC%' AND (model ILIKE '%EV%' OR model ILIKE '%EC3%');

-- ─────────────────────────────────────────────────────────────────────────────
-- BMW EV Series (iX3, i4, i7, iX, i5)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 210 kW (NMC 80 kWh) — BMW 5th Gen eDrive',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — BMW EV Reducer Oil Spec GS7000-6 SAE 75W-90 — Kapasitas: ±1.5 L | Baterai NMC 80 kWh',
  oli_transmisi  = 'BMW Spec GS7000-6 SAE 75W-90 (BMW OEM 83 22 0 440 214) — Kapasitas: ±1.5 L | Coolant: BMW HOAT (biru muda)',
  updated_at     = NOW()
WHERE merek ILIKE '%BMW%' AND model ILIKE '%iX3%';

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 250 kW RWD (NMC 83.9 kWh eDrive40) / AWD 400 kW (NMC 83.9 kWh M50)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — BMW EV Reducer Oil Spec GS7000-6 SAE 75W-90 — Kapasitas: ±1.5 L | Baterai NMC 83.9 kWh',
  oli_transmisi  = 'BMW Spec GS7000-6 SAE 75W-90 (BMW OEM 83 22 0 440 214) — Kapasitas: ±1.5 L (RWD) / 3.0 L (AWD) | Coolant: BMW HOAT (biru muda)',
  updated_at     = NOW()
WHERE merek ILIKE '%BMW%' AND model ILIKE '%i4%';

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 400 kW (NMC 101.7 kWh i7 xDrive60) / 490 kW (NMC 101.7 kWh i7 M70)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — BMW EV Reducer Oil Spec GS7000-6 SAE 75W-90 — Kapasitas: ±3.0 L total (AWD) | Baterai NMC 101.7 kWh',
  oli_transmisi  = 'BMW Spec GS7000-6 SAE 75W-90 (BMW OEM 83 22 0 440 214) — Kapasitas: ±3.0 L total (AWD) | Coolant: BMW HOAT (biru muda)',
  updated_at     = NOW()
WHERE merek ILIKE '%BMW%' AND model ILIKE '%i7%';

UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM AWD 240 kW (NMC 71 kWh iX xDrive40) / 385 kW (NMC 111.5 kWh iX xDrive50 / M60)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — BMW EV Reducer Oil Spec GS7000-6 SAE 75W-90 — Kapasitas: ±3.0 L total (AWD) | Baterai NMC 71–111.5 kWh',
  oli_transmisi  = 'BMW Spec GS7000-6 SAE 75W-90 (BMW OEM 83 22 0 440 214) — Kapasitas: ±3.0 L total (AWD) | Coolant: BMW HOAT (biru muda)',
  updated_at     = NOW()
WHERE merek ILIKE '%BMW%' AND model ILIKE '% iX%';

-- ─────────────────────────────────────────────────────────────────────────────
-- WULING Air ev duplikat (ID 7560) — fix oli_transmisi yang salah (pakai ATF Jatco)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 30 kW (Standard Range) / 50 kW (Long Range) / 20 kW (Lite)',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Reducer Gear Oil SAE 75W-85 GL-4 — Kapasitas: ±0.8 L | Baterai LFP 17.3 kWh (SR) / 26.5 kWh (LR)',
  oli_transmisi  = 'Reducer Gear Oil SAE 75W-85 GL-4 (Wuling spec) — Kapasitas: ±0.8 L | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE id = 7560; -- Wuling Air ev duplikat

-- WULING BinguoEV duplikat (ID 7561)
UPDATE kendaraan SET
  bahan_bakar    = 'Listrik (BEV)',
  kode_mesin     = 'PMSM 50 kW (Long Range) / 75 kW (Premium Range) — Baterai LFP 31.9–37.9 kWh',
  kapasitas_cc   = 'N/A (Motor Listrik)',
  viskositas_oli = 'Tidak Ada — Kendaraan Listrik (BEV) tidak menggunakan oli mesin',
  standar_oli    = 'Tidak Berlaku — BEV tidak memiliki mesin pembakaran internal',
  kapasitas_oli  = 'Tidak Ada — BEV tidak memiliki oli mesin',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — 1 kecepatan)',
  detail_transmisi = 'Single-Speed Reduction Gear — Reducer Gear Oil SAE 75W-85 GL-4 — Kapasitas: ±1.0 L | Baterai LFP 31.9–37.9 kWh',
  oli_transmisi  = 'Reducer Gear Oil SAE 75W-85 GL-4 (Wuling spec) — Kapasitas: ±1.0 L | Coolant: OAT G48 Ready Mix',
  updated_at     = NOW()
WHERE id = 7561;

-- ─────────────────────────────────────────────────────────────────────────────
-- GEELY / GWM / CHERY EV yang masih salah data
-- ─────────────────────────────────────────────────────────────────────────────
-- GWM Tank 300 PHEV — ini hybrid diesel+listrik, bukan pure EV
-- Tapi viskositas_olinya masih "15W-40 CI-4" diesel padahal mesinnya bensin PHEV
UPDATE kendaraan SET
  bahan_bakar    = 'Bensin + Listrik (Hybrid HEV / PHEV)',
  kode_mesin     = 'GW4N20A 2.0T Turbocharged + Motor Listrik PHEV',
  kapasitas_cc   = '2000 cc (2.0T Turbo)',
  viskositas_oli = '5W-30 API SN+ / SP (GWM OEM spec untuk mesin 2.0T)',
  standar_oli    = 'API SN+ / SP / ILSAC GF-5 — GWM spec 2.0T (cek buku manual)',
  kapasitas_oli  = '4.5 L (dengan filter)',
  tipe_transmisi = 'DHT (Dedicated Hybrid Transmission) + Motor Listrik',
  detail_transmisi = 'DHT (Dedicated Hybrid Transmission) — GWM DHT Fluid (khusus, bukan ATF biasa) — Kapasitas: ±4.0 L | Baterai 37.1 kWh (PHEV off-road)',
  oli_transmisi  = 'GWM DHT Fluid (wajib OEM — jangan gunakan ATF biasa) — Kapasitas: ±4.0 L | Coolant: GWM OAT Pink',
  updated_at     = NOW()
WHERE id = 7603; -- GWM Tank 300 PHEV

UPDATE kendaraan SET
  bahan_bakar    = 'Bensin + Listrik (Hybrid HEV / PHEV)',
  kode_mesin     = 'GW4C20B 3.0T V6 Twin-Turbo + Motor Listrik PHEV (Hi4-T system)',
  kapasitas_cc   = '3000 cc (3.0T V6 Twin-Turbo)',
  viskositas_oli = '5W-30 API SP / SN+ (GWM OEM spec untuk V6 3.0T)',
  standar_oli    = 'API SP / SN+ — GWM spec 3.0T V6 (cek buku manual)',
  kapasitas_oli  = '5.5 L (dengan filter)',
  tipe_transmisi = 'DHT (Dedicated Hybrid Transmission) Hi4-T + Motor Listrik',
  detail_transmisi = 'DHT Hi4-T (Dedicated Hybrid Transmission) — GWM DHT Fluid OEM — Kapasitas: ±5.0 L | Baterai 37.1 kWh (PHEV)',
  oli_transmisi  = 'GWM DHT Fluid (wajib OEM) — Kapasitas: ±5.0 L | Coolant: GWM OAT Pink Ready Mix',
  updated_at     = NOW()
WHERE id = 7604; -- GWM Tank 500 PHEV

-- =============================================================================
-- STEP 3: FIX DATA HYBRID YANG MASIH GENERIK
-- =============================================================================

-- ─────────────────────────────────────────────────────────────────────────────
-- TOYOTA Hybrid yang sudah ada tapi perlu verifikasi
-- bZ4X sudah ditangani di atas (BEV)
-- Hybrid ICE+EV: viskositas_oli harusnya ada karena ada mesin bensin
-- ─────────────────────────────────────────────────────────────────────────────
-- Camry Hybrid XV50 (2AZ-FXE) — data sudah ada, hanya perbaikan detail
UPDATE kendaraan SET
  kode_mesin     = '2AR-FXE (2.5L Atkinson Cycle + Motor Listrik) — Toyota Hybrid Synergy Drive (HSD)',
  kapasitas_cc   = '2494 cc (2.5L Atkinson)',
  viskositas_oli = '0W-20 Toyota SLLC2 API SN atau 0W-16 (Gen2)',
  standar_oli    = 'API SN / ILSAC GF-5 — Toyota wajib 0W-20 (Synthetic)',
  kapasitas_oli  = '4.7 L (dengan filter)',
  updated_at     = NOW()
WHERE id = 6457; -- Toyota Camry 2.5 Hybrid XV50

UPDATE kendaraan SET
  kode_mesin     = '2AR-FXE / A25A-FXS (2.5L Atkinson Cycle + Motor Listrik) — Toyota HSD Gen4',
  kapasitas_cc   = '2487 cc (2.5L Atkinson Cycle)',
  viskositas_oli = '0W-16 Toyota Genuine Motor Oil / 0W-20 (opsional API SN)',
  standar_oli    = 'API SN / ILSAC GF-5 — Toyota wajib 0W-16 atau 0W-20 (Full Synthetic)',
  kapasitas_oli  = '4.2 L (dengan filter)',
  updated_at     = NOW()
WHERE id = 6459; -- Toyota Camry 2.5 Hybrid XV70

-- Corolla Altis Hybrid
UPDATE kendaraan SET
  kode_mesin     = '2ZR-FBE / M20A-FXS (1.8L atau 2.0L Atkinson Cycle + Motor Listrik) — Toyota HSD Gen4',
  kapasitas_cc   = '1798 cc (1.8L) / 1987 cc (2.0L Atkinson)',
  viskositas_oli = '0W-16 API SN+ GF-6A (Toyota spec) / 0W-20 (opsional)',
  standar_oli    = 'API SN+ / ILSAC GF-6A — Toyota spec 0W-16 (Full Synthetic)',
  kapasitas_oli  = '3.8 L (1.8L / dengan filter) / 4.2 L (2.0L)',
  updated_at     = NOW()
WHERE id = 6759;

-- C-HR Hybrid
UPDATE kendaraan SET
  kode_mesin     = '2ZR-FBE / M20A-FKS (1.8L atau 2.0L + Motor Listrik) — Toyota HSD Gen4',
  kapasitas_cc   = '1798 cc (1.8L) / 1987 cc (2.0L Atkinson)',
  viskositas_oli = '0W-16 API SN+ GF-6A (Toyota spec) / 0W-20 (opsional)',
  standar_oli    = 'API SN+ / ILSAC GF-6A — Toyota spec (Full Synthetic)',
  kapasitas_oli  = '3.8 L (1.8L / dengan filter) / 4.2 L (2.0L)',
  updated_at     = NOW()
WHERE id = 6710;

-- RAV4 PHEV GR Sport
UPDATE kendaraan SET
  kode_mesin     = 'A25A-FXS 2.5L Atkinson + Dual Motor PHEV (Front 182 kW + Rear 54 kW)',
  kapasitas_cc   = '2487 cc (2.5L Atkinson PHEV)',
  viskositas_oli = '0W-16 Toyota Genuine / 0W-20 API SP GF-6A',
  standar_oli    = 'API SP / ILSAC GF-6A — Toyota spec PHEV (Full Synthetic)',
  kapasitas_oli  = '4.8 L (dengan filter)',
  tipe_transmisi = 'E-CVT (Electric CVT — HSD PHEV)',
  detail_transmisi = 'E-CVT (Toyota HSD PHEV) — Toyota Genuine ATF WS (Power Split Device) — Kapasitas: ±2.6 L | Baterai 18.1 kWh (PHEV)',
  oli_transmisi  = 'Toyota Genuine ATF WS (wajib — khusus Toyota HSD) — Kapasitas: ±2.6 L | Coolant: Toyota SLLC2 (merah muda) Ready Mix',
  updated_at     = NOW()
WHERE id = 6714;

-- ─────────────────────────────────────────────────────────────────────────────
-- NISSAN e-Power Hybrid (Kicks, Serena, X-Trail)
-- e-Power: mesin bensin hanya sebagai generator, roda digerakkan motor listrik
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = 'HR12DE 1.2L 3-silinder NA + Generator + Motor Listrik EM57 (Nissan e-Power)',
  kapasitas_cc   = '1198 cc (1.2L — generator only, tidak menghubungkan roda)',
  viskositas_oli = '0W-20 API SN / SP (Nissan genuine spec)',
  standar_oli    = 'API SN / SP — Nissan spec 0W-20 (Full Synthetic)',
  kapasitas_oli  = '3.4 L (dengan filter)',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — e-Power, roda digerakkan motor)',
  detail_transmisi = 'Single-Speed Reduction Gear (Nissan e-Power — mesin hanya generator) — Nissan EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: ±1.5 L | Baterai 1.5 kWh (buffer)',
  oli_transmisi  = 'Nissan EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: ±1.5 L | Coolant: Nissan OAT Ready Mix (warna hijau tua)',
  updated_at     = NOW()
WHERE id = 6354; -- Nissan Kicks e-Power

UPDATE kendaraan SET
  kode_mesin     = 'MR20DD / KR15DDT 1.5T + Generator + Motor Listrik (Nissan e-Power Series HEV)',
  kapasitas_cc   = '1997 cc (2.0L MR20) / 1498 cc (1.5T KR15)',
  viskositas_oli = '0W-20 API SN+ / SP (Nissan genuine spec)',
  standar_oli    = 'API SN+ / SP — Nissan spec 0W-20 (Full Synthetic)',
  kapasitas_oli  = '4.2 L (MR20 / dengan filter) / 4.0 L (KR15T)',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — e-Power, roda digerakkan motor)',
  detail_transmisi = 'Single-Speed Reduction Gear (Nissan e-Power) — Nissan EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: ±1.8 L | Baterai 2.1 kWh (buffer)',
  oli_transmisi  = 'Nissan EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: ±1.8 L | Coolant: Nissan OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 6381; -- Nissan X-Trail e-Power

UPDATE kendaraan SET
  kode_mesin     = 'MR20DD 2.0L NA + Generator + Motor Listrik (Nissan e-Power) — 7-seat Minivan',
  kapasitas_cc   = '1997 cc (2.0L MR20 — generator only)',
  viskositas_oli = '0W-20 API SN+ / SP (Nissan genuine spec)',
  standar_oli    = 'API SN+ / SP — Nissan spec 0W-20 (Full Synthetic)',
  kapasitas_oli  = '4.0 L (dengan filter)',
  tipe_transmisi = 'Single-Speed Reduction Gear (EV — e-Power, roda digerakkan motor)',
  detail_transmisi = 'Single-Speed Reduction Gear (Nissan e-Power) — Nissan EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: ±1.8 L | Baterai 2.1 kWh (buffer)',
  oli_transmisi  = 'Nissan EV Reducer Oil SAE 75W-90 GL-4 — Kapasitas: ±1.8 L | Coolant: Nissan OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 6384; -- Nissan Serena e-Power

-- ─────────────────────────────────────────────────────────────────────────────
-- DAIHATSU Rocky Hybrid
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = 'WA-VEX 1.2L 3-silinder NA + Motor Listrik 48V Mild Hybrid (MHEV) — Toyota/Daihatsu DNGA',
  kapasitas_cc   = '1196 cc (1.2L 3-silinder WA-VEX)',
  viskositas_oli = '0W-16 API SN+ GF-6A (wajib — mesin 1.2L sensitif viskositas)',
  standar_oli    = 'API SN+ / ILSAC GF-6A — Daihatsu/Toyota wajib 0W-16 (Full Synthetic)',
  kapasitas_oli  = '2.6 L (dengan filter — kapasitas kecil, ganti tepat waktu)',
  tipe_transmisi = 'CVT + Motor Listrik 48V MHEV',
  detail_transmisi = 'D-CVT (Daihatsu Integrated CVT) — DAIHATSU/TOYOTA Genuine CVT Fluid FE — Kapasitas: ±5.0 L | Baterai 48V Lithium',
  oli_transmisi  = 'Toyota/Daihatsu Genuine CVT Fluid FE (atau Castrol Transmax CVT FE) — Kapasitas: ±5.0 L | Coolant: Toyota SLLC2 (merah muda)',
  updated_at     = NOW()
WHERE id = 6781; -- Daihatsu Rocky Hybrid

-- ─────────────────────────────────────────────────────────────────────────────
-- SUZUKI Hybrid (Fronx Smart Hybrid, Grand Vitara Hybrid, Ertiga Hybrid)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = 'Z15E 1.5L 4-silinder DOHC + 48V Integrated Starter Generator (ISG/SHVS — Suzuki Hybrid Vehicle System)',
  kapasitas_cc   = '1462 cc (1.5L Z15E)',
  viskositas_oli = '0W-16 ACEA C1 (Suzuki/Maruti spec) / 0W-20 API SP GF-6A',
  standar_oli    = 'ACEA C1 / API SP GF-6A — Suzuki SHVS spec (Full Synthetic)',
  kapasitas_oli  = '3.4 L (dengan filter)',
  tipe_transmisi = 'MT 5-speed / AT 6-speed + ISG 48V',
  detail_transmisi = 'MT 5-speed atau AT 6-speed (Aisin) + ISG 48V Mild Hybrid — Suzuki ATF 3317 (AT) / GL-3 75W-90 (MT) — Kapasitas: MT 2.0 L / AT 6.0 L | Baterai 48V Lithium',
  oli_transmisi  = 'Suzuki ATF 3317 (AT) / SAE 75W-90 GL-3 (MT) — Kapasitas: MT 2.0 L / AT 6.0 L | Coolant: Suzuki OAT (merah)',
  updated_at     = NOW()
WHERE id = 6393; -- Suzuki Fronx Smart Hybrid

UPDATE kendaraan SET
  kode_mesin     = 'Z15E 1.5L 4-silinder DOHC + 48V ISG (SHVS) — Grand Vitara Hybrid',
  kapasitas_cc   = '1462 cc (1.5L Z15E)',
  viskositas_oli = '0W-16 ACEA C1 (Suzuki/Maruti spec) / 0W-20 API SP GF-6A',
  standar_oli    = 'ACEA C1 / API SP GF-6A — Suzuki SHVS spec (Full Synthetic)',
  kapasitas_oli  = '3.4 L (dengan filter)',
  tipe_transmisi = 'AT 6-speed + ISG 48V / MT 5-speed + ISG 48V',
  detail_transmisi = 'AT 6-speed (Aisin) / MT 5-speed + ISG 48V Mild Hybrid — Suzuki ATF 3317 (AT) — Kapasitas: AT 6.0 L / MT 2.0 L | Baterai 48V Lithium',
  oli_transmisi  = 'Suzuki ATF 3317 (AT) / SAE 75W-90 GL-3 (MT) — Kapasitas: AT 6.0 L / MT 2.0 L | Coolant: Suzuki OAT (merah)',
  updated_at     = NOW()
WHERE id = 6357; -- Suzuki Grand Vitara Hybrid

UPDATE kendaraan SET
  kode_mesin     = 'K15C 1.5L 4-silinder DOHC + 48V ISG (SHVS) — Ertiga Facelift Hybrid',
  kapasitas_cc   = '1462 cc (1.5L K15C)',
  viskositas_oli = '0W-20 API SP GF-6A / 5W-30 (opsional)',
  standar_oli    = 'API SP / ILSAC GF-6A — Suzuki K15C spec',
  kapasitas_oli  = '3.6 L (dengan filter)',
  updated_at     = NOW()
WHERE id = 6879; -- Suzuki Ertiga Facelift Hybrid

-- ─────────────────────────────────────────────────────────────────────────────
-- LEXUS Hybrid (NX350h, RX350h)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = 'T24A-FTS 2.5L Turbo + Motor Listrik + Inverter — NX350h Multi Stage Hybrid (MSH)',
  kapasitas_cc   = '2393 cc (2.5L T24A-FTS Turbo)',
  viskositas_oli = '0W-16 Lexus / Toyota Genuine (wajib — spec MSH)',
  standar_oli    = 'API SN+ / ILSAC GF-6A — Lexus/Toyota wajib 0W-16 MSH (Full Synthetic)',
  kapasitas_oli  = '5.3 L (dengan filter)',
  tipe_transmisi = 'E-CVT (Multi Stage Hybrid — HSD Gen4)',
  detail_transmisi = 'E-CVT Multi Stage Hybrid (Lexus HSD Gen4) — Toyota Genuine ATF WS — Kapasitas: ±2.6 L | Baterai Nickel-MH / Li-Ion',
  oli_transmisi  = 'Toyota/Lexus Genuine ATF WS (wajib — jangan ganti ATF Dexron) — Kapasitas: ±2.6 L | Coolant: Toyota SLLC2 (merah muda)',
  updated_at     = NOW()
WHERE id = 6374; -- LEXUS NX350h

UPDATE kendaraan SET
  kode_mesin     = 'A25A-FXS 2.5L Atkinson Cycle + Dual Motor AWD — Lexus Multi Stage Hybrid (MSH) Gen4',
  kapasitas_cc   = '2487 cc (2.5L A25A-FXS Atkinson)',
  viskositas_oli = '0W-16 Lexus / Toyota Genuine (wajib — spec MSH)',
  standar_oli    = 'API SN+ / ILSAC GF-6A — Lexus/Toyota wajib 0W-16 (Full Synthetic)',
  kapasitas_oli  = '4.8 L (dengan filter)',
  tipe_transmisi = 'E-CVT (Multi Stage Hybrid — HSD Gen4 AWD)',
  detail_transmisi = 'E-CVT Multi Stage Hybrid AWD (Lexus HSD) — Toyota Genuine ATF WS — Kapasitas: ±2.6 L | Baterai Li-Ion',
  oli_transmisi  = 'Toyota/Lexus Genuine ATF WS (wajib) — Kapasitas: ±2.6 L | Coolant: Toyota SLLC2 (merah muda)',
  updated_at     = NOW()
WHERE id = 6373; -- LEXUS RX350h

-- ─────────────────────────────────────────────────────────────────────────────
-- MAZDA CX-60 PHEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = 'HY-VSKYD 2.5L Skyactiv-G + Motor Listrik PHEV — Mazda e-Skyactiv PHEV',
  kapasitas_cc   = '2488 cc (2.5L Skyactiv-G Atkinson)',
  viskositas_oli = '0W-20 Mazda Genuine API SP GF-6A',
  standar_oli    = 'API SP / ILSAC GF-6A — Mazda spec 2.5L (Full Synthetic)',
  kapasitas_oli  = '5.1 L (dengan filter)',
  tipe_transmisi = 'AT 8-speed SKYACTIV-Drive + Motor Listrik PHEV',
  detail_transmisi = 'AT 8-speed SKYACTIV-Drive + Motor Listrik PHEV — Mazda ATF JWS 3324 / M-V (Aisin AW) — Kapasitas: ±7.6 L | Baterai 17.8 kWh PHEV',
  oli_transmisi  = 'Mazda Genuine ATF M-V / JWS 3324 (8AT SKYACTIV-Drive) — Kapasitas: ±7.6 L | Coolant: Mazda FL22 OAT (hijau)',
  updated_at     = NOW()
WHERE id = 6359; -- Mazda CX-60

-- ─────────────────────────────────────────────────────────────────────────────
-- BMW Hybrid (530e, i8, XM 50e, XM PHEV)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = 'B46 2.0L TwinPower Turbo + eDrive Motor 83 kW — BMW eDrive PHEV',
  kapasitas_cc   = '1998 cc (2.0L B46 TwinPower Turbo)',
  viskositas_oli = '0W-30 BMW Longlife-04 (LL-04 — wajib BMW)',
  standar_oli    = 'BMW Longlife-04 (LL-04) — 0W-30 Full Synthetic (wajib — jangan ganti API SN biasa)',
  kapasitas_oli  = '5.0 L (dengan filter)',
  tipe_transmisi = 'AT 8-speed ZF 8HP + Motor Listrik PHEV',
  detail_transmisi = 'ZF 8HP 8-speed AT + Motor Listrik PHEV — ZF Lifeguard 8 / BMW ATF 83 22 0 440 214 — Kapasitas: ±8.5 L | Baterai 12 kWh PHEV',
  oli_transmisi  = 'ZF Lifeguard Fluid 8 (ZF 8HP — BMW OEM 83 22 0 440 214) — Kapasitas: ±8.5 L | Coolant: BMW HOAT (biru muda)',
  updated_at     = NOW()
WHERE id = 7010; -- BMW 530e PHEV

UPDATE kendaraan SET
  kode_mesin     = 'B38 1.5L 3-silinder Turbo + Motor Listrik 96 kW — BMW i8 Sports PHEV',
  kapasitas_cc   = '1499 cc (1.5L B38K15T0 3-silinder Turbo)',
  viskositas_oli = '0W-30 BMW Longlife-04 (LL-04 — wajib BMW i8)',
  standar_oli    = 'BMW Longlife-04 (LL-04) — 0W-30 Full Synthetic (wajib)',
  kapasitas_oli  = '3.5 L (dengan filter — mesin kecil 3-silinder)',
  tipe_transmisi = 'AT 6-speed (Aisin) + Motor Listrik + RWD',
  detail_transmisi = 'AT 6-speed Aisin (rear) + Motor Listrik (front, RWD, 96 kW) — Aisin ATF Type JP / BMW ATF — Kapasitas: ±5.0 L | Baterai 11.6 kWh PHEV',
  oli_transmisi  = 'Aisin ATF Type JP (BMW i8 6AT) — Kapasitas: ±5.0 L | Coolant: BMW HOAT (biru muda)',
  updated_at     = NOW()
WHERE id = 7078; -- BMW i8 PHEV

UPDATE kendaraan SET
  kode_mesin     = 'S68 4.4L V8 TwinPower Turbo + Motor Listrik PHEV — BMW XM Hi-Performance PHEV',
  kapasitas_cc   = '4395 cc (4.4L V8 S68 TwinPower Turbo)',
  viskositas_oli = '0W-30 BMW Longlife-04 (LL-04 — wajib BMW M)',
  standar_oli    = 'BMW Longlife-04 (LL-04) — 0W-30 Full Synthetic (wajib — mesin M V8)',
  kapasitas_oli  = '7.0 L (dengan filter — V8 berkapasitas besar)',
  tipe_transmisi = 'AT 8-speed ZF 8HP + Motor Listrik PHEV',
  detail_transmisi = 'ZF 8HP 8-speed AT + Motor Listrik PHEV — ZF Lifeguard 8 — Kapasitas: ±9.0 L | Baterai 25.7 kWh PHEV',
  oli_transmisi  = 'ZF Lifeguard Fluid 8 (BMW OEM 83 22 0 440 214) — Kapasitas: ±9.0 L | Coolant: BMW HOAT (biru muda)',
  updated_at     = NOW()
WHERE id IN (7070, 7071); -- BMW XM 50e & XM PHEV V8

-- ─────────────────────────────────────────────────────────────────────────────
-- VOLVO PHEV (XC40, XC60, XC90, S90) — Hybrid ICE + Motor Listrik
-- Punya mesin bensin → viskositas oli sudah ada, perlu detail lebih spesifik
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = 'B4204T48 2.0L 4-silinder Turbo + Motor Listrik 65 kW PHEV — Volvo T8 Recharge',
  kapasitas_cc   = '1969 cc (2.0L B4204T48 Turbo)',
  viskositas_oli = '0W-20 ACEA C5 (Volvo OEM spec — wajib full synthetic)',
  standar_oli    = 'ACEA C5 / API SP — Volvo spec PHEV (Full Synthetic — jangan ganti dengan oli biasa)',
  kapasitas_oli  = '5.0 L (dengan filter)',
  tipe_transmisi = 'AT 8-speed Aisin + Motor Listrik Rear PHEV',
  detail_transmisi = 'AT 8-speed Aisin TG-81SC (depan) + Motor Listrik Rear 65 kW PHEV — Volvo ATF AW-1 / JWS 3324 — Kapasitas: ±8.5 L | Baterai 18.8 kWh (XC40 PHEV)',
  oli_transmisi  = 'Volvo ATF AW-1 / JWS 3324 (Aisin 8AT) — Kapasitas: ±8.5 L | Coolant: Volvo OAT (ungu/lila) Ready Mix',
  updated_at     = NOW()
WHERE id = 7508; -- Volvo XC40 PHEV

UPDATE kendaraan SET
  kode_mesin     = 'B4204T31 2.0L 4-silinder Turbo + Motor Listrik 65 kW PHEV — Volvo T8 Recharge XC60',
  kapasitas_cc   = '1969 cc (2.0L B4204T31 Turbo)',
  viskositas_oli = '0W-20 ACEA C5 (Volvo OEM spec — wajib)',
  standar_oli    = 'ACEA C5 / API SP — Volvo PHEV spec (Full Synthetic)',
  kapasitas_oli  = '5.0 L (dengan filter)',
  tipe_transmisi = 'AT 8-speed Aisin + Motor Listrik Rear PHEV',
  detail_transmisi = 'AT 8-speed Aisin TG-81SC + Motor Listrik Rear PHEV 65 kW — Volvo ATF AW-1 / JWS 3324 — Kapasitas: ±8.5 L | Baterai 18.8 kWh (T8) / MHEV B5 tanpa baterai besar',
  oli_transmisi  = 'Volvo ATF AW-1 / JWS 3324 (Aisin 8AT) — Kapasitas: ±8.5 L | Coolant: Volvo OAT (ungu/lila)',
  updated_at     = NOW()
WHERE id = 7509; -- Volvo XC60 PHEV

UPDATE kendaraan SET
  kode_mesin     = 'B6304T4 2.0L 4-silinder SuperTurbo + Motor Listrik 65 kW PHEV — Volvo T8 Recharge XC90',
  kapasitas_cc   = '1969 cc (2.0L SuperTurbo B6304T4)',
  viskositas_oli = '0W-20 ACEA C5 (Volvo OEM spec — wajib)',
  standar_oli    = 'ACEA C5 / API SP — Volvo PHEV spec (Full Synthetic)',
  kapasitas_oli  = '5.5 L (dengan filter)',
  tipe_transmisi = 'AT 8-speed Aisin + Motor Listrik Rear PHEV',
  detail_transmisi = 'AT 8-speed Aisin TG-81SC + Motor Listrik Rear PHEV — Volvo ATF AW-1 / JWS 3324 — Kapasitas: ±9.0 L | Baterai 18.8 kWh (T8)',
  oli_transmisi  = 'Volvo ATF AW-1 / JWS 3324 (Aisin 8AT) — Kapasitas: ±9.0 L | Coolant: Volvo OAT (ungu/lila)',
  updated_at     = NOW()
WHERE id = 7510; -- Volvo XC90 PHEV

UPDATE kendaraan SET
  kode_mesin     = 'B4204T47 2.0L 4-silinder Turbo + Motor Listrik PHEV — Volvo T8 Recharge S90',
  kapasitas_cc   = '1969 cc (2.0L B4204T47 Turbo + Kompressor + Motor Listrik)',
  viskositas_oli = '0W-20 ACEA C5 (Volvo OEM spec — wajib)',
  standar_oli    = 'ACEA C5 / API SP — Volvo PHEV spec (Full Synthetic)',
  kapasitas_oli  = '5.0 L (dengan filter)',
  tipe_transmisi = 'AT 8-speed Aisin + Motor Listrik Rear PHEV',
  detail_transmisi = 'AT 8-speed Aisin TG-81SC + Motor Listrik Rear PHEV — Volvo ATF AW-1 / JWS 3324 — Kapasitas: ±8.5 L | Baterai 18.8 kWh PHEV',
  oli_transmisi  = 'Volvo ATF AW-1 / JWS 3324 (Aisin 8AT) — Kapasitas: ±8.5 L | Coolant: Volvo OAT (ungu/lila)',
  updated_at     = NOW()
WHERE id = 7514; -- Volvo S90 PHEV

-- ─────────────────────────────────────────────────────────────────────────────
-- JEEP Wrangler 4xe PHEV
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = 'Hurricane 2.0L 4-silinder Turbo + Motor Listrik PHEV — Jeep 4xe',
  kapasitas_cc   = '1995 cc (2.0L Hurricane Turbo)',
  viskositas_oli = '0W-20 SAE API SP GF-6A (Jeep/Stellantis MS-6395)',
  standar_oli    = 'Mopar / Stellantis MS-6395 — API SP GF-6A 0W-20 (Full Synthetic)',
  kapasitas_oli  = '4.7 L (dengan filter)',
  tipe_transmisi = 'AT 8-speed TorqueFlite + Motor Listrik PHEV',
  detail_transmisi = 'TorqueFlite 8-speed AT + Motor Listrik PHEV — Mopar ATF+4 (wajib) — Kapasitas: ±8.0 L | Baterai 17 kWh PHEV',
  oli_transmisi  = 'Mopar ATF+4 (wajib — spesifik Stellantis/Jeep, jangan ganti Dexron) — Kapasitas: ±8.0 L | Coolant: Mopar HOAT (oranye)',
  updated_at     = NOW()
WHERE id = 7371; -- Jeep Wrangler 4xe

-- ─────────────────────────────────────────────────────────────────────────────
-- MG Hybrid (MG ZS Hybrid+, MG HS PHEV, MG 3 Hybrid+, MG VS HEV)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = '1.5L 4-silinder NA + Motor Listrik 100 kW — MG ZS Hybrid+ (SAIC DHT)',
  kapasitas_cc   = '1490 cc (1.5L NA)',
  viskositas_oli = '5W-30 API SN / SP (MG/SAIC spec)',
  standar_oli    = 'API SN / SP — MG/SAIC spec (Full Synthetic)',
  kapasitas_oli  = '3.8 L (dengan filter)',
  tipe_transmisi = 'DHT (Dedicated Hybrid Transmission — SAIC)',
  detail_transmisi = 'DHT (SAIC Dedicated Hybrid Transmission) — SAIC DHT Fluid (OEM spec — jangan ATF biasa) — Kapasitas: ±4.0 L | Baterai 1.8 kWh HEV',
  oli_transmisi  = 'SAIC DHT Fluid (MG OEM spec — wajib) — Kapasitas: ±4.0 L | Coolant: MG OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7400; -- MG ZS Hybrid+

UPDATE kendaraan SET
  kode_mesin     = '1.5T 4-silinder Turbo + Motor Listrik PHEV — MG HS PHEV (SAIC DHT)',
  kapasitas_cc   = '1499 cc (1.5T Turbo)',
  viskositas_oli = '5W-30 API SN / SP (MG/SAIC spec)',
  standar_oli    = 'API SN / SP — MG/SAIC PHEV spec (Full Synthetic)',
  kapasitas_oli  = '4.0 L (dengan filter)',
  tipe_transmisi = 'DHT PHEV (SAIC Dedicated Hybrid Transmission)',
  detail_transmisi = 'DHT PHEV (SAIC) — SAIC DHT Fluid OEM — Kapasitas: ±4.0 L | Baterai 16.6 kWh PHEV',
  oli_transmisi  = 'SAIC DHT Fluid OEM (wajib) — Kapasitas: ±4.0 L | Coolant: MG OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7401; -- MG HS PHEV

UPDATE kendaraan SET
  kode_mesin     = '1.5L 3-silinder + Motor Listrik 100 kW HEV — MG 3 Hybrid+ (SAIC DHT)',
  kapasitas_cc   = '1490 cc (1.5L 3-silinder)',
  viskositas_oli = '5W-30 API SN / SP (MG/SAIC spec)',
  standar_oli    = 'API SN / SP — MG/SAIC HEV spec',
  kapasitas_oli  = '3.6 L (dengan filter)',
  tipe_transmisi = 'DHT (SAIC Dedicated Hybrid Transmission)',
  detail_transmisi = 'DHT (SAIC) — SAIC DHT Fluid OEM — Kapasitas: ±3.8 L | Baterai 1.8 kWh HEV',
  oli_transmisi  = 'SAIC DHT Fluid OEM (wajib) — Kapasitas: ±3.8 L | Coolant: MG OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7402; -- MG 3 Hybrid+

UPDATE kendaraan SET
  kode_mesin     = '1.5L 4-silinder + Motor Listrik HEV — MG VS HEV',
  kapasitas_cc   = '1490 cc (1.5L NA)',
  viskositas_oli = '5W-30 API SN / SP (MG/SAIC spec)',
  standar_oli    = 'API SN / SP — MG/SAIC HEV spec',
  kapasitas_oli  = '3.8 L (dengan filter)',
  tipe_transmisi = 'CVT + Motor Listrik HEV',
  detail_transmisi = 'CVT + Motor Listrik HEV — SAIC CVT Fluid (OEM spec) — Kapasitas: ±6.0 L | Baterai HEV kecil',
  oli_transmisi  = 'SAIC CVT Fluid (MG OEM spec) — Kapasitas: ±6.0 L | Coolant: MG OAT Ready Mix',
  updated_at     = NOW()
WHERE id = 7399; -- MG VS HEV

-- ─────────────────────────────────────────────────────────────────────────────
-- WULING Almaz RS Hybrid
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  kode_mesin     = 'L2B 1.5T Turbo + Motor Listrik 60 kW HEV — Wuling Hybrid (SAIC platform)',
  kapasitas_cc   = '1490 cc (1.5T L2B Turbo)',
  viskositas_oli = '5W-30 API SN / SP (SAIC/Wuling spec)',
  standar_oli    = 'API SN / SP — SAIC/Wuling spec (Full Synthetic)',
  kapasitas_oli  = '4.0 L (dengan filter)',
  tipe_transmisi = 'DHT (Dedicated Hybrid Transmission)',
  detail_transmisi = 'DHT + Motor Listrik HEV (SAIC) — SAIC DHT Fluid OEM — Kapasitas: ±4.0 L | Baterai HEV kecil',
  oli_transmisi  = 'SAIC DHT Fluid OEM (Wuling spec — wajib OEM) — Kapasitas: ±4.0 L | Coolant: Wuling OAT G48',
  updated_at     = NOW()
WHERE id = 7563; -- Wuling Almaz RS Hybrid

-- ─────────────────────────────────────────────────────────────────────────────
-- HONDA CR-Z Hybrid (bahan_bakar masih "Bensin" padahal ini Hybrid)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  bahan_bakar    = 'Bensin + Listrik (Hybrid HEV / PHEV)',
  kode_mesin     = 'LEA 1.5L i-VTEC + IMA Motor Listrik — Honda Integrated Motor Assist (IMA)',
  kapasitas_cc   = '1496 cc (1.5L LEA i-VTEC)',
  viskositas_oli = '0W-20 Honda Genuine Ultra LEO API SN',
  standar_oli    = 'API SN — Honda spec 0W-20 (Full Synthetic)',
  kapasitas_oli  = '3.2 L (dengan filter)',
  tipe_transmisi = 'MT 6-speed / CVT (Honda Eco Assist)',
  detail_transmisi = 'MT 6-speed atau CVT Honda — Honda CVTF (CVT) / MTF-III 08798-9031 (MT) — Kapasitas: CVT ±3.6 L / MT 1.5 L | Baterai NiMH 1.1 kWh IMA',
  oli_transmisi  = 'Honda CVTF (CVT) / Honda MTF-III 08798-9031 (MT) — Kapasitas: CVT ±3.6 L / MT 1.5 L | Coolant: Honda Blue Coolant Type 2 OAT',
  updated_at     = NOW()
WHERE id = 6198; -- Honda CR-Z Hybrid

-- =============================================================================
-- STEP 4: VERIFIKASI AKHIR
-- Pastikan tidak ada kendaraan EV pure yang masih punya data oli mesin ICE
-- =============================================================================

-- Laporan sementara (tidak dieksekusi, hanya referensi):
-- SELECT id, merek, model, bahan_bakar, viskositas_oli
-- FROM kendaraan
-- WHERE (bahan_bakar ILIKE '%listrik%' OR bahan_bakar ILIKE '%BEV%')
--   AND viskositas_oli NOT ILIKE '%Tidak Ada%'
-- ORDER BY merek, model;

COMMIT;

-- =============================================================================
-- Ringkasan perubahan:
-- 1. DELETE: Semua baris placeholder model 'Kategori' dan 'TOTAL'
-- 2. UPDATE BEV: AION (4 model), BYD (4 model), Wuling Air EV/BinguoEV/Cloud EV,
--    Hyundai IONIQ5/6, KIA EV6/EV9, Mercedes EQ-series (8 model),
--    MG EV series (6 model), MINI Electric, NETA (4 model), Toyota bZ4X,
--    VW ID.Buzz, Volvo EV (5 model), Subaru Solterra, Renault EV (3 model),
--    smart (3 model), XPENG (3 model), Leapmotor (2 model), MAXUS (2 model),
--    VinFast (9 model total), Polytron (2 model), Lepas (3 model), BAIC EV,
--    BMW EV (iX3/i4/i7/iX)
-- 3. UPDATE Hybrid: Toyota (Camry/Corolla/C-HR/RAV4), Nissan e-Power (3 model),
--    Daihatsu Rocky, Suzuki (3 model), Lexus (2 model), Mazda CX-60,
--    BMW (530e/i8/XM), Volvo PHEV (4 model), Jeep 4xe, MG Hybrid (4 model),
--    Wuling Almaz, Honda CR-Z
-- 4. Fix GWM Tank 300/500 PHEV yang viskositas olinya salah (diesel vs bensin)
-- =============================================================================
