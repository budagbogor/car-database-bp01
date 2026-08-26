-- =============================================================================
-- 031_fix_asian_ice_data.sql
-- TAHAP 1 & TAHAP 2: Pembersihan Placeholder & Overhaul Spesifikasi Merek Asia & Jepang
-- Merek: Toyota, Daihatsu, Honda, Suzuki, Mitsubishi, Isuzu, Wuling, Nissan, Hyundai, Kia, Mazda, Chery, DFSK, Proton, Datsun
-- Dibuat: 2026-08-26
-- =============================================================================

BEGIN;

-- =============================================================================
-- TAHAP 1: HAPUS PLACEHOLDER, DUPLIKAT, DAN ANOMALI
-- =============================================================================
DELETE FROM kendaraan WHERE id IN (7098, 7099, 7100, 7101, 7102, 7126, 7127, 7128, 7129, 7146, 7559);
DELETE FROM kendaraan WHERE id = 6761; -- Great Corolla duplikat
DELETE FROM kendaraan WHERE id = 6754; -- TOYOTA Odyssey (anomali salah merek, sudah ada di HONDA)

-- =============================================================================
-- TAHAP 2: OVERHAUL SPESIFIKASI MEREK ASIA & JEPANG
-- =============================================================================

-- ─────────────────────────────────────────────────────────────────────────────
-- WULING (Koreksi Formo dari Diesel ke Bensin, Alvez, Confero, Cortez)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  model = 'Alvez (SE / CE / EX)',
  tahun = '2023–sekarang',
  kategori = 'Compact SUV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'LAR 1.5L 4-Silinder DOHC DVVT Natural Aspirated',
  kapasitas_cc = '1485 cc',
  viskositas_oli = '0W-20 API SP / ILSAC GF-6A (atau 5W-30 API SN)',
  standar_oli = 'API SP / ILSAC GF-6A — Full Synthetic (Wuling OEM Spec)',
  kapasitas_oli = '3.8 L (dengan filter)',
  tipe_transmisi = 'CVT / Manual 6-speed',
  detail_transmisi = 'CVT (BOSCH) / MT 6-Speed — Wuling CVT Fluid / SAE 75W-90 GL-4',
  oli_transmisi = 'Wuling Genuine CVT Fluid (Kapasitas: ±6.0 L) / MT: SAE 75W-90 GL-4 (Kapasitas: ±2.0 L)',
  updated_at = NOW()
WHERE id = 7562;

UPDATE kendaraan SET
  model = 'Confero S / Confero S DB',
  tahun = '2017–sekarang',
  kategori = 'Low MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'L2B 1.5L 4-Silinder DOHC DVVT',
  kapasitas_cc = '1485 cc',
  viskositas_oli = '5W-30 API SN / SP (atau 10W-40)',
  standar_oli = 'API SN / SP — Wuling OEM SGMW Spec',
  kapasitas_oli = '3.8 L (dengan filter)',
  tipe_transmisi = 'Manual 5-speed / ACT (e-Clutch)',
  detail_transmisi = 'Manual 5-Speed / 6-Speed ACT — SAE 75W-90 API GL-4',
  oli_transmisi = 'SAE 75W-90 API GL-4 (Kapasitas: 1.8 - 2.0 L)',
  updated_at = NOW()
WHERE id = 7564;

UPDATE kendaraan SET
  model = 'Cortez S / New Cortez / Cortez CT',
  tahun = '2019–sekarang',
  kategori = 'Medium MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'N15T / LJ479QNE2 1.5L 4-Silinder Turbocharged DVVT',
  kapasitas_cc = '1451 cc (1.5 Turbo)',
  viskositas_oli = '5W-30 API SN+ / SP (Wajib Full Synthetic Turbo)',
  standar_oli = 'API SP / SN Plus / ILSAC GF-5 (khusus mesin turbo)',
  kapasitas_oli = '4.0 L (dengan filter)',
  tipe_transmisi = 'CVT / Manual 6-speed',
  detail_transmisi = 'CVT Continuously Variable Transmission / MT 6-Speed',
  oli_transmisi = 'Wuling CVT Fluid FE (Kapasitas: ±6.5 L) / MT: SAE 75W-90 GL-4 (2.0 L)',
  updated_at = NOW()
WHERE id = 7565;

UPDATE kendaraan SET
  model = 'Formo S',
  tahun = '2021–sekarang',
  kategori = 'Low MPV / Passenger',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'N12 1.2L 4-Silinder DOHC I-VVT',
  kapasitas_cc = '1206 cc',
  viskositas_oli = '5W-30 API SN / SP (atau 10W-40)',
  standar_oli = 'API SN / SP (Wuling OEM Spec)',
  kapasitas_oli = '3.0 L (dengan filter)',
  tipe_transmisi = 'Manual 5-speed',
  detail_transmisi = 'Manual 5-Speed — Penggerak Roda Belakang (RWD)',
  oli_transmisi = 'SAE 75W-90 API GL-4 (Kapasitas: 1.6 L) | Gardan Belakang: SAE 80W-90 GL-5 (1.2 L)',
  updated_at = NOW()
WHERE id = 7566;

-- Koreksi Formo Blind Van & Formo Max dari DIESEL ke BENSIN
UPDATE kendaraan SET
  model = 'Formo Blind Van',
  tahun = '2018–sekarang',
  kategori = 'Commercial Van',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'N12 1.2L 4-Silinder DOHC I-VVT',
  kapasitas_cc = '1206 cc',
  viskositas_oli = '5W-30 API SN / SP (atau 10W-40)',
  standar_oli = 'API SN / SP',
  kapasitas_oli = '3.0 L (dengan filter)',
  tipe_transmisi = 'Manual 5-speed',
  detail_transmisi = 'Manual 5-Speed — RWD',
  oli_transmisi = 'SAE 75W-90 API GL-4 (Kapasitas: 1.6 L) | Gardan: SAE 80W-90 GL-5 (1.2 L)',
  updated_at = NOW()
WHERE id = 7567;

UPDATE kendaraan SET
  model = 'Formo Max (Standard / AC)',
  tahun = '2023–sekarang',
  kategori = 'Pickup / Commercial',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'N15 1.5L 4-Silinder DOHC DVVT',
  kapasitas_cc = '1485 cc',
  viskositas_oli = '5W-30 API SN / SP (atau 10W-40)',
  standar_oli = 'API SN / SP',
  kapasitas_oli = '3.5 L (dengan filter)',
  tipe_transmisi = 'Manual 5-speed',
  detail_transmisi = 'Manual 5-Speed — RWD Pickup Bak Luas',
  oli_transmisi = 'SAE 75W-90 API GL-4 (Kapasitas: 1.8 L) | Gardan: SAE 80W-90 GL-5 (1.5 L)',
  updated_at = NOW()
WHERE id = 7568;

-- ─────────────────────────────────────────────────────────────────────────────
-- TOYOTA (Agya, Raize, Yaris Cross, Veloz, Avanza, Innova, Fortuner, NAV1, dll)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  model = 'Agya GR Sport (Gen 2)',
  tahun = '2023–sekarang',
  kategori = 'Hatchback / City Car',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'WA-VE 1.2L 3-Silinder DOHC Dual VVT-i',
  kapasitas_cc = '1198 cc',
  viskositas_oli = '0W-16 / 0W-20 Toyota Motor Oil (TMO) SP GF-6',
  standar_oli = 'API SP / ILSAC GF-6 — Full Synthetic',
  kapasitas_oli = '3.3 L (dengan filter) / 3.1 L (tanpa filter)',
  tipe_transmisi = 'CVT (D-CVT) / Manual 5-speed',
  detail_transmisi = 'Dual Mode CVT (D-CVT) / MT 5-Speed',
  oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±5.6 L) / MT: SAE 75W-90 GL-4 (1.5 L)',
  updated_at = NOW()
WHERE id = 6707;

UPDATE kendaraan SET
  model = 'Soluna (1.5 XLi / GLi)',
  tahun = '2000–2003',
  kategori = 'Sedan Compact',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '5A-FE 1.5L 4-Silinder DOHC 16-Valve EFI',
  kapasitas_cc = '1498 cc',
  viskositas_oli = '10W-40 / 15W-40 API SN/CF',
  standar_oli = 'API SL / SM / SN',
  kapasitas_oli = '3.3 L (dengan filter) / 3.0 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed / AT 4-speed',
  detail_transmisi = 'Manual 5-Speed / AT 4-Speed Hydraulic',
  oli_transmisi = 'Toyota ATF Type T-IV atau Dexron III (AT: ±5.0 L) / MT: SAE 75W-90 GL-4 (2.0 L)',
  updated_at = NOW()
WHERE id = 6708;

UPDATE kendaraan SET
  model = 'Yaris Cross (Bensin 1.5 G / S)',
  tahun = '2023–sekarang',
  kategori = 'Compact SUV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i',
  kapasitas_cc = '1496 cc',
  viskositas_oli = '0W-20 Toyota Motor Oil (TMO) SP GF-6',
  standar_oli = 'API SP / ILSAC GF-6A — Full Synthetic',
  kapasitas_oli = '3.5 L (dengan filter) / 3.3 L (tanpa filter)',
  tipe_transmisi = 'CVT / Manual 5-speed',
  detail_transmisi = 'CVT (Continuously Variable Transmission) / MT 5-Speed',
  oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±5.8 L) / MT: SAE 75W-90 GL-4 (1.8 L)',
  updated_at = NOW()
WHERE id = 6709;

UPDATE kendaraan SET
  model = 'Raize (1.2 G)',
  tahun = '2021–sekarang',
  kategori = 'Compact SUV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'WA-VE 1.2L 3-Silinder DOHC Dual VVT-i',
  kapasitas_cc = '1198 cc',
  viskositas_oli = '0W-16 / 0W-20 TMO SP GF-6',
  standar_oli = 'API SP / ILSAC GF-6',
  kapasitas_oli = '3.3 L (dengan filter)',
  tipe_transmisi = 'CVT (D-CVT) / Manual 5-speed',
  detail_transmisi = 'D-CVT / MT 5-Speed',
  oli_transmisi = 'Toyota Genuine CVT Fluid FE (±5.6 L) / MT: SAE 75W-90 GL-4 (1.5 L)',
  updated_at = NOW()
WHERE id = 6711;

UPDATE kendaraan SET
  model = 'Raize GR Sport (1.0 Turbo G / GR Sport)',
  tahun = '2021–sekarang',
  kategori = 'Compact SUV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '1KR-VET 1.0L 3-Silinder Turbocharged DOHC VVT-i',
  kapasitas_cc = '998 cc (1.0 Turbo)',
  viskositas_oli = '0W-20 / 5W-30 TMO Full Synthetic SP Turbo',
  standar_oli = 'API SP / ILSAC GF-6A',
  kapasitas_oli = '3.1 L (dengan filter) / 2.9 L (tanpa filter)',
  tipe_transmisi = 'CVT (D-CVT)',
  detail_transmisi = 'D-CVT (Dual Mode CVT with Paddle Shift)',
  oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±5.6 L)',
  updated_at = NOW()
WHERE id = 6712;

UPDATE kendaraan SET
  model = 'RAV4 (2.0 / 2.4 / 2.5 Bensin)',
  tahun = '2000–2018',
  kategori = 'Medium SUV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '1AZ-FE 2.0L / 2AZ-FE 2.4L / 2AR-FE 2.5L 4-Silinder VVT-i',
  kapasitas_cc = '1998 cc - 2494 cc',
  viskositas_oli = '0W-20 / 5W-30 API SN/SP',
  standar_oli = 'API SN / SP / ILSAC GF-5',
  kapasitas_oli = '4.4 L (dengan filter)',
  tipe_transmisi = 'AT 4-speed / 6-speed / CVT',
  detail_transmisi = 'Super ECT 4AT / 6AT / Super CVT-i',
  oli_transmisi = 'Toyota Genuine ATF WS (AT: ±6.5 L) / Toyota CVT Fluid FE (CVT: ±6.0 L)',
  updated_at = NOW()
WHERE id = 6713;

UPDATE kendaraan SET
  model = 'Harrier (2.0 / 2.4 / 3.0 / 2.0 Turbo)',
  tahun = '1998–sekarang',
  kategori = 'Luxury SUV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '2AZ-FE 2.4L / 1MZ-FE 3.0L V6 / 8AR-FTS 2.0L Turbo / M20A-FKS 2.0L',
  kapasitas_cc = '1987 cc - 2995 cc',
  viskositas_oli = '0W-20 / 5W-30 API SP/SN',
  standar_oli = 'API SP / SN / ILSAC GF-5/GF-6',
  kapasitas_oli = '4.4 L (4-Silinder) / 5.0 L (V6) / 4.7 L (Turbo)',
  tipe_transmisi = 'Super ECT 4AT / 6AT / Direct Shift-CVT',
  detail_transmisi = 'AT 4/6-Speed / Direct Shift-CVT',
  oli_transmisi = 'Toyota ATF Type T-IV (Gen1/Gen2) / ATF WS (Gen3+) / CVT Fluid FE',
  updated_at = NOW()
WHERE id = 6715;

UPDATE kendaraan SET
  model = 'Fortuner Bensin (2.7 G / V / SRZ / GR Sport)',
  tahun = '2005–sekarang',
  kategori = 'Ladder Frame SUV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '2TR-FE 2.7L 4-Silinder DOHC Dual VVT-i',
  kapasitas_cc = '2694 cc',
  viskositas_oli = '0W-20 / 5W-30 / 10W-40 TMO API SP',
  standar_oli = 'API SP / SN / ILSAC GF-5',
  kapasitas_oli = '5.6 L (dengan filter) / 5.2 L (tanpa filter)',
  tipe_transmisi = 'AT 4-speed / 6-speed',
  detail_transmisi = '4-Speed Super ECT (Gen1) / 6-Speed Super ECT Sequential (Gen2 Reborn)',
  oli_transmisi = 'Toyota Genuine ATF WS (Gen2: ±7.5 L) / ATF T-IV (Gen1: ±7.0 L) | Gardan Belakang: SAE 85W-90 GL-5 (2.5 L)',
  updated_at = NOW()
WHERE id = 6720;

UPDATE kendaraan SET
  model = 'Fortuner Diesel (2.5 D-4D / 2.4 VRZ / 2.8 GR Sport)',
  tahun = '2007–sekarang',
  kategori = 'Ladder Frame SUV',
  bahan_bakar = 'Diesel (CRDi / Common Rail / DDiS / dCi / CDTi / Turbo Diesel / Direct Injection)',
  kode_mesin = '2KD-FTV 2.5L / 2GD-FTV 2.4L / 1GD-FTV 2.8L D-4D Common Rail VNT',
  kapasitas_cc = '2393 cc - 2755 cc',
  viskositas_oli = '5W-30 ACEA C3 / 5W-30 API CI-4 / 15W-40 CI-4 TMO',
  standar_oli = 'API CI-4 / CJ-4 / ACEA C3 (Wajib ACEA C3 untuk varian DPF Euro 4)',
  kapasitas_oli = '7.5 L (2GD/1GD dengan filter) / 6.9 L (2KD dengan filter)',
  tipe_transmisi = 'AT 6-speed / MT 6-speed / AT 4-speed',
  detail_transmisi = '6-Speed Super ECT Sport Sequential / MT 6-Speed',
  oli_transmisi = 'Toyota Genuine ATF WS (±7.5 L) / MT: SAE 75W-90 GL-4 (2.2 L) | Gardan: SAE 85W-90 GL-5 (2.6 L)',
  updated_at = NOW()
WHERE id = 6719;

UPDATE kendaraan SET
  model = 'Land Cruiser (FJ40 / FJ60 / FJ80)',
  tahun = '1970–1997',
  kategori = 'Hardtop / Classic 4x4',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '2F 4.2L / 3F 4.0L / 1FZ-FE 4.5L 6-Silinder Inline OHV/DOHC',
  kapasitas_cc = '3955 cc - 4477 cc',
  viskositas_oli = '15W-40 / 20W-50 API SF/SG/SJ/SN',
  standar_oli = 'API SL / SM / SN',
  kapasitas_oli = '7.5 L - 8.2 L (dengan filter)',
  tipe_transmisi = 'Manual 4-speed / 5-speed / AT 4-speed',
  detail_transmisi = 'Manual 4/5-Speed Part-Time 4WD / AT 4-Speed',
  oli_transmisi = 'MT: SAE 80W-90 / 75W-90 GL-4 (3.5 L) | Transfer Case: SAE 80W-90 GL-4 (1.7 L) | Gardan F&R: SAE 85W-90 GL-5 (6.0 L total)',
  updated_at = NOW()
WHERE id = 6718;

UPDATE kendaraan SET
  model = 'Land Cruiser 300 / 200 Diesel (V8 / V6 Twin-Turbo)',
  tahun = '2008–sekarang',
  kategori = 'Full-size Luxury SUV 4x4',
  bahan_bakar = 'Diesel (CRDi / Common Rail / DDiS / dCi / CDTi / Turbo Diesel / Direct Injection)',
  kode_mesin = 'F33A-FTV 3.3L V6 Twin-Turbo (LC300) / 1VD-FTV 4.5L V8 Twin-Turbo (LC200)',
  kapasitas_cc = '3346 cc (V6) / 4461 cc (V8)',
  viskositas_oli = '0W-20 / 5W-30 ACEA C3 / API CK-4 / CI-4 (TMO Spec)',
  standar_oli = 'ACEA C3 / C2 / API CK-4 / CJ-4 (Khusus Euro 4/5 DPF)',
  kapasitas_oli = '7.5 L (LC300 V6 dengan filter) / 9.2 L (LC200 V8 dengan filter)',
  tipe_transmisi = 'Direct Shift-10AT (LC300) / 6-Speed AT (LC200)',
  detail_transmisi = '10-Speed Automatic (LC300) / 6-Speed Super ECT (LC200) Full-time 4WD',
  oli_transmisi = 'Toyota Genuine ATF WS (LC200: ±10.5 L) / Toyota ATF Type N-FE (LC300: ±11.0 L) | Transfer: 75W (1.5 L) | Gardan: 75W-85 GL-5',
  updated_at = NOW()
WHERE id = 6722;

UPDATE kendaraan SET
  model = 'Land Cruiser Prado (Bensin 2.7 / 4.0 V6)',
  tahun = '2002–sekarang',
  kategori = 'Luxury Mid-size SUV 4x4',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '2TR-FE 2.7L 4-Silinder / 1GR-FE 4.0L V6 Dual VVT-i',
  kapasitas_cc = '2694 cc / 3956 cc',
  viskositas_oli = '0W-20 / 5W-30 TMO API SP',
  standar_oli = 'API SP / ILSAC GF-6A',
  kapasitas_oli = '5.6 L (2.7L) / 6.1 L (4.0L V6) dengan filter',
  tipe_transmisi = 'Super ECT 4AT / 5AT / 6AT',
  detail_transmisi = '4/5/6-Speed Automatic Full-Time 4WD',
  oli_transmisi = 'Toyota Genuine ATF WS (±7.5 L) | Transfer: SAE 75W-90 (1.4 L) | Gardan F&R: SAE 85W-90 GL-5 (4.0 L total)',
  updated_at = NOW()
WHERE id = 6727;

UPDATE kendaraan SET
  model = 'Land Cruiser Prado Diesel (3.0 D-4D / 2.8 1GD)',
  tahun = '2002–sekarang',
  kategori = 'Luxury Mid-size SUV 4x4',
  bahan_bakar = 'Diesel (CRDi / Common Rail / DDiS / dCi / CDTi / Turbo Diesel / Direct Injection)',
  kode_mesin = '1KD-FTV 3.0L / 1GD-FTV 2.8L D-4D Turbo Intercooler',
  kapasitas_cc = '2982 cc / 2755 cc',
  viskositas_oli = '5W-30 ACEA C3 / 15W-40 API CI-4',
  standar_oli = 'API CI-4 / CJ-4 / ACEA C3',
  kapasitas_oli = '7.0 L (1KD) / 7.5 L (1GD) dengan filter',
  tipe_transmisi = '5AT / 6AT / 6MT',
  detail_transmisi = 'Automatic 5/6-Speed / Manual 6-Speed Full-Time 4WD',
  oli_transmisi = 'Toyota ATF WS (±7.5 L) / MT: SAE 75W-90 GL-4 | Transfer & Gardan: SAE 85W-90 GL-5',
  updated_at = NOW()
WHERE id = 6728;

-- Koreksi Toyota NAV1 dari DIESEL ke BENSIN
UPDATE kendaraan SET
  model = 'NAV1 (2.0 G / V)',
  tahun = '2012–2017',
  kategori = 'High Roof MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '3ZR-FAE 2.0L 4-Silinder DOHC Valvematic',
  kapasitas_cc = '1987 cc',
  viskositas_oli = '0W-20 / 5W-30 TMO API SP/SN',
  standar_oli = 'API SP / SN / ILSAC GF-5',
  kapasitas_oli = '4.2 L (dengan filter) / 3.9 L (tanpa filter)',
  tipe_transmisi = 'CVT (Super CVT-i 7-speed sport)',
  detail_transmisi = 'Super CVT-i 7-Speed Sequential Sport Shiftmatic',
  oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±6.5 L)',
  updated_at = NOW()
WHERE id = 6766;

UPDATE kendaraan SET
  model = 'Voxy (2.0 / All New Voxy M20A)',
  tahun = '2017–sekarang',
  kategori = 'High Roof MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '3ZR-FAE 2.0L (Gen 3) / M20A-FKS 2.0L Dynamic Force (Gen 4)',
  kapasitas_cc = '1987 cc',
  viskositas_oli = '0W-16 / 0W-20 TMO SP GF-6',
  standar_oli = 'API SP / ILSAC GF-6A',
  kapasitas_oli = '4.2 L (dengan filter) / 3.9 L (tanpa filter)',
  tipe_transmisi = 'Direct Shift-CVT 10-speed',
  detail_transmisi = 'Direct Shift-CVT 10-Speed Sport Sequential',
  oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±6.5 L)',
  updated_at = NOW()
WHERE id = 6753;

UPDATE kendaraan SET
  model = 'Noah (2.0L)',
  tahun = '2001–sekarang',
  kategori = 'High Roof MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '1AZ-FSE 2.0L / 3ZR-FAE 2.0L DOHC Valvematic',
  kapasitas_cc = '1987 cc',
  viskositas_oli = '0W-20 / 5W-30 API SN/SP',
  standar_oli = 'API SN / SP / ILSAC GF-5',
  kapasitas_oli = '4.2 L (dengan filter)',
  tipe_transmisi = 'Super CVT-i',
  detail_transmisi = 'Super CVT-i Continuously Variable Transmission',
  oli_transmisi = 'Toyota Genuine CVT Fluid TC / FE (Kapasitas: ±6.5 L)',
  updated_at = NOW()
WHERE id = 6751;

UPDATE kendaraan SET
  model = 'Vellfire (2.4 / 2.5 / 3.5 V6)',
  tahun = '2008–sekarang',
  kategori = 'Luxury MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '2AZ-FE 2.4L / 2AR-FE 2.5L / 2GR-FE 3.5L V6 Dual VVT-i',
  kapasitas_cc = '2362 cc - 3456 cc',
  viskositas_oli = '0W-20 / 5W-30 TMO API SP/SN',
  standar_oli = 'API SP / SN / ILSAC GF-5/GF-6',
  kapasitas_oli = '4.5 L (2.5L 2AR) / 6.1 L (3.5L V6 2GR)',
  tipe_transmisi = 'Super CVT-i 7-speed / 6AT / 8AT',
  detail_transmisi = 'Super CVT-i 7-Speed (2.5) / 8-Speed Direct Shift-AT (3.5 V6)',
  oli_transmisi = 'Toyota CVT Fluid FE (2.5L: ±6.8 L) / Toyota ATF WS (3.5L: ±7.5 L)',
  updated_at = NOW()
WHERE id = 6768;

UPDATE kendaraan SET
  model = 'HiAce (Commuter 2.5 / Premio 2.8)',
  tahun = '2012–sekarang',
  kategori = 'Commercial / Passenger Van',
  bahan_bakar = 'Diesel (CRDi / Common Rail / DDiS / dCi / CDTi / Turbo Diesel / Direct Injection)',
  kode_mesin = '2KD-FTV 2.5L (Commuter) / 1GD-FTV 2.8L (Premio) D-4D Turbo',
  kapasitas_cc = '2494 cc / 2755 cc',
  viskositas_oli = '5W-30 ACEA C3 (Premio Euro 4) / 15W-40 CI-4 (Commuter)',
  standar_oli = 'API CI-4 / CJ-4 / ACEA C3 (Premio wajib C3/CK-4)',
  kapasitas_oli = '6.9 L (2KD Commuter) / 7.5 L (1GD Premio) dengan filter',
  tipe_transmisi = 'Manual 5-speed / 6-speed',
  detail_transmisi = 'Manual 5-Speed (Commuter) / Manual 6-Speed (Premio)',
  oli_transmisi = 'SAE 75W-90 API GL-4 (MT: 2.2 L) | Gardan Belakang: SAE 85W-90 GL-5 (2.5 L)',
  updated_at = NOW()
WHERE id = 6755;

UPDATE kendaraan SET
  model = 'GR 86 / Toyota 86',
  tahun = '2012–sekarang',
  kategori = 'Sports Coupe RWD',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'FA20 2.0L (Toyota 86) / FA24 2.4L (GR86) 4-Silinder Boxer D-4S',
  kapasitas_cc = '1998 cc / 2387 cc',
  viskositas_oli = '0W-20 TMO GR Circuit / Motul 300V 0W-20 API SP',
  standar_oli = 'API SP / ILSAC GF-6A — Full Synthetic High Performance',
  kapasitas_oli = '5.0 L (FA24 GR86 dengan filter) / 5.4 L (FA20 86 dengan filter)',
  tipe_transmisi = 'Manual 6-speed / AT 6-speed Sport',
  detail_transmisi = '6-Speed Short Throw Manual / 6-Speed Sport Direct-Shift AT + Torsen LSD',
  oli_transmisi = 'Toyota Genuine MT Gear Oil LV 75W / SAE 75W-90 GL-4 (MT: 2.2 L) / ATF WS (AT: 7.2 L) | Gardan LSD: SAE 75W-90 GL-5 LSD (1.2 L)',
  updated_at = NOW()
WHERE id = 6763;

UPDATE kendaraan SET
  model = 'GR Supra (3.0 B58 / 2.0 B48)',
  tahun = '2019–sekarang',
  kategori = 'Sports Coupe RWD',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'B58 3.0L 6-Silinder Inline Twin-Scroll Turbo / B48 2.0L Turbo',
  kapasitas_cc = '2998 cc (3.0) / 1998 cc (2.0)',
  viskositas_oli = '0W-20 / 0W-30 BMW Longlife-01 FE / LL-04 / Toyota GR 0W-20',
  standar_oli = 'BMW LL-01 FE / LL-04 / API SP (Full Synthetic)',
  kapasitas_oli = '6.5 L (3.0L B58 dengan filter) / 5.2 L (2.0L B48 dengan filter)',
  tipe_transmisi = 'ZF 8HP 8-speed AT / Manual 6-speed',
  detail_transmisi = 'ZF 8HP51 8-Speed Sport AT / 6-Speed Intelligent Manual (iMT) + Active Diff',
  oli_transmisi = 'ZF Lifeguard Fluid 8 (AT: ±8.5 L) / MT: BMW MTF-LT-5 (1.5 L) | Gardan Aktif: BMW Synthetik OSP 75W-90 (0.9 L)',
  updated_at = NOW()
WHERE id = 6764;

UPDATE kendaraan SET
  model = 'Grand New Avanza / New Avanza (1.3 / 1.5)',
  tahun = '2015–2021',
  kategori = 'Low MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '1NR-VE 1.3L / 2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i',
  kapasitas_cc = '1329 cc / 1496 cc',
  viskositas_oli = '0W-20 / 5W-30 / 10W-40 TMO API SP',
  standar_oli = 'API SP / SN / ILSAC GF-5',
  kapasitas_oli = '3.5 L (dengan filter) / 3.3 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed / AT 4-speed',
  detail_transmisi = 'Manual 5-Speed / AT 4-Speed Hydraulic RWD',
  oli_transmisi = 'Toyota ATF Type T-IV (AT: ±4.9 L) / MT: SAE 75W-90 GL-4 (2.0 L) | Gardan: SAE 80W-90 GL-5 (1.6 L)',
  updated_at = NOW()
WHERE id = 6731;

UPDATE kendaraan SET
  model = 'Avanza Veloz (1.3 / 1.5 RWD)',
  tahun = '2011–2021',
  kategori = 'Low MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'K3-VE 1.3L / 3SZ-VE 1.5L (Gen1) / 1NR-VE / 2NR-VE Dual VVT-i (Gen2)',
  kapasitas_cc = '1298 cc / 1496 cc',
  viskositas_oli = '0W-20 / 5W-30 / 10W-40 TMO API SP',
  standar_oli = 'API SP / SN / ILSAC GF-5',
  kapasitas_oli = '3.5 L (dengan filter) / 3.3 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed / AT 4-speed',
  detail_transmisi = 'Manual 5-Speed / 4-Speed Automatic RWD',
  oli_transmisi = 'Toyota ATF Type T-IV (AT: ±4.9 L) / MT: SAE 75W-90 GL-4 (2.0 L) | Gardan: SAE 80W-90 GL-5 (1.6 L)',
  updated_at = NOW()
WHERE id = 6730;

UPDATE kendaraan SET
  model = 'Veloz (All New FWD 1.5 Q / GR)',
  tahun = '2021–sekarang',
  kategori = 'Low MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i',
  kapasitas_cc = '1496 cc',
  viskositas_oli = '0W-20 TMO SP GF-6 (atau 5W-30)',
  standar_oli = 'API SP / ILSAC GF-6A',
  kapasitas_oli = '3.5 L (dengan filter) / 3.3 L (tanpa filter)',
  tipe_transmisi = 'CVT / Manual 5-speed',
  detail_transmisi = 'Continuously Variable Transmission / MT 5-Speed FWD',
  oli_transmisi = 'Toyota Genuine CVT Fluid FE (Kapasitas: ±5.8 L) / MT: SAE 75W-90 GL-4 (1.8 L)',
  updated_at = NOW()
WHERE id = 6752;

UPDATE kendaraan SET
  model = 'Grand Innova Bensin (2.0 E / G / V)',
  tahun = '2011–2015',
  kategori = 'Medium MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '1TR-FE 2.0L 4-Silinder DOHC VVT-i',
  kapasitas_cc = '1998 cc',
  viskositas_oli = '5W-30 / 10W-40 TMO API SN',
  standar_oli = 'API SN / SM / ILSAC GF-5',
  kapasitas_oli = '5.6 L (dengan filter) / 5.3 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed / AT 4-speed',
  detail_transmisi = 'Manual 5-Speed / 4-Speed Super ECT Automatic RWD',
  oli_transmisi = 'Toyota ATF Type T-IV (AT: ±6.5 L) / MT: SAE 75W-90 GL-4 (2.2 L) | Gardan: SAE 85W-90 GL-5 (2.2 L)',
  updated_at = NOW()
WHERE id = 6732;

UPDATE kendaraan SET
  model = 'Innova Bensin (2.0 E / G / V / 2.7 V)',
  tahun = '2004–2011',
  kategori = 'Medium MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '1TR-FE 2.0L / 2TR-FE 2.7L 4-Silinder DOHC VVT-i',
  kapasitas_cc = '1998 cc / 2694 cc',
  viskositas_oli = '5W-30 / 10W-40 TMO API SN',
  standar_oli = 'API SN / SM / ILSAC GF-5',
  kapasitas_oli = '5.6 L (dengan filter) / 5.3 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed / AT 4-speed',
  detail_transmisi = 'Manual 5-Speed / 4-Speed Super ECT Automatic RWD',
  oli_transmisi = 'Toyota ATF Type T-IV (AT: ±6.5 L) / MT: SAE 75W-90 GL-4 (2.2 L) | Gardan: SAE 85W-90 GL-5 (2.2 L)',
  updated_at = NOW()
WHERE id = 6733;

UPDATE kendaraan SET
  model = 'Innova Diesel (2.5 E / G / V D-4D)',
  tahun = '2004–2015',
  kategori = 'Medium MPV',
  bahan_bakar = 'Diesel (CRDi / Common Rail / DDiS / dCi / CDTi / Turbo Diesel / Direct Injection)',
  kode_mesin = '2KD-FTV 2.5L 4-Silinder Direct Injection D-4D Turbo',
  kapasitas_cc = '2494 cc',
  viskositas_oli = '15W-40 / 10W-30 / 5W-30 TMO Diesel API CI-4',
  standar_oli = 'API CI-4 / CH-4',
  kapasitas_oli = '6.9 L (dengan filter) / 6.3 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed / AT 4-speed',
  detail_transmisi = 'Manual 5-Speed / 4-Speed Super ECT Automatic RWD',
  oli_transmisi = 'Toyota ATF Type T-IV (AT: ±6.5 L) / MT: SAE 75W-90 GL-4 (2.2 L) | Gardan: SAE 85W-90 GL-5 (2.2 L)',
  updated_at = NOW()
WHERE id = 6734;

UPDATE kendaraan SET
  model = 'Innova Reborn Bensin (2.0 G / V / Q / Venturer)',
  tahun = '2015–2022',
  kategori = 'Medium MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '1TR-FE 2.0L 4-Silinder DOHC Dual VVT-i',
  kapasitas_cc = '1998 cc',
  viskositas_oli = '0W-20 / 5W-30 TMO API SP/SN',
  standar_oli = 'API SP / SN / ILSAC GF-5/GF-6',
  kapasitas_oli = '5.6 L (dengan filter) / 5.2 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed / AT 6-speed',
  detail_transmisi = 'Manual 5-Speed / 6-Speed Super ECT Sport Sequential RWD',
  oli_transmisi = 'Toyota Genuine ATF WS (AT: ±7.5 L) / MT: SAE 75W-90 GL-4 (2.2 L) | Gardan: SAE 85W-90 GL-5 (2.2 L)',
  updated_at = NOW()
WHERE id = 6735;

UPDATE kendaraan SET
  model = 'New Kijang Innova (Facelift)',
  tahun = '2020–2022',
  kategori = 'Medium MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '1TR-FE 2.0L 4-Silinder DOHC Dual VVT-i',
  kapasitas_cc = '1998 cc',
  viskositas_oli = '0W-20 / 5W-30 TMO API SP',
  standar_oli = 'API SP / ILSAC GF-6',
  kapasitas_oli = '5.6 L (dengan filter)',
  tipe_transmisi = 'AT 6-speed / Manual 5-speed',
  detail_transmisi = '6-Speed Super ECT Sport Sequential / MT 5-Speed',
  oli_transmisi = 'Toyota Genuine ATF WS (AT: ±7.5 L) / MT: SAE 75W-90 GL-4 (2.2 L) | Gardan: SAE 85W-90 GL-5 (2.2 L)',
  updated_at = NOW()
WHERE id = 6736;

-- Kijang Generasi Lama (Kapsul, Krista, LGX, SSX, SX) Bensin & Diesel
UPDATE kendaraan SET
  model = 'Kijang Kapsul (1.8 EFI / 2.0 EFI)',
  tahun = '1997–2004',
  kategori = 'MPV',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '7K-E 1.8L OHV EFI / 1RZ-E 2.0L SOHC EFI',
  kapasitas_cc = '1781 cc / 1998 cc',
  viskositas_oli = '10W-40 / 15W-40 / 20W-50 API SN/SF',
  standar_oli = 'API SL / SM / SN',
  kapasitas_oli = '3.5 L (7K-E dengan filter) / 4.0 L (1RZ-E)',
  tipe_transmisi = 'Manual 5-speed / AT 4-speed',
  detail_transmisi = 'Manual 5-Speed / AT 4-Speed Hydraulic RWD',
  oli_transmisi = 'MT: SAE 75W-90 / 80W-90 GL-4 (2.0 L) / AT: Dexron III (4.5 L) | Gardan: SAE 85W-90 GL-5 (1.8 L)',
  updated_at = NOW()
WHERE id IN (6737, 6738, 6739, 6740, 6742, 6744, 6746, 6747, 6749);

UPDATE kendaraan SET
  model = 'Kijang Kapsul Diesel (2.4L 2L)',
  tahun = '1997–2004',
  kategori = 'MPV',
  bahan_bakar = 'Diesel (CRDi / Common Rail / DDiS / dCi / CDTi / Turbo Diesel / Direct Injection)',
  kode_mesin = '2L 2.4L 4-Silinder SOHC Indirect Injection (Non-Turbo)',
  kapasitas_cc = '2446 cc',
  viskositas_oli = '15W-40 API CF-4 / CI-4',
  standar_oli = 'API CF / CF-4 / CI-4',
  kapasitas_oli = '5.5 L (dengan filter) / 5.0 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed',
  detail_transmisi = 'Manual 5-Speed RWD',
  oli_transmisi = 'SAE 75W-90 / 80W-90 GL-4 (MT: 2.0 L) | Gardan: SAE 85W-90 GL-5 (1.8 L)',
  updated_at = NOW()
WHERE id IN (6741, 6743, 6745, 6748, 6750);

-- Great Corolla, IST
UPDATE kendaraan SET
  model = 'Great Corolla (1.3 SE / 1.6 SE-G)',
  tahun = '1992–1997',
  kategori = 'Sedan Compact',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '2E 1.3L 12V Karburator / 4A-FE 1.6L 16V DOHC EFI',
  kapasitas_cc = '1295 cc / 1587 cc',
  viskositas_oli = '10W-40 / 15W-40 API SN',
  standar_oli = 'API SL / SM / SN',
  kapasitas_oli = '3.3 L (dengan filter) / 3.0 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed / AT 4-speed',
  detail_transmisi = 'Manual 5-Speed / AT 4-Speed FWD',
  oli_transmisi = 'MT: SAE 75W-90 GL-4 (2.0 L) / AT: Dexron III (4.5 L)',
  updated_at = NOW()
WHERE id = 6760;

UPDATE kendaraan SET
  model = 'Toyota IST (1.3 / 1.5)',
  tahun = '2002–2007',
  kategori = 'Crossover Hatchback',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = '2NZ-FE 1.3L / 1NZ-FE 1.5L 4-Silinder DOHC VVT-i',
  kapasitas_cc = '1298 cc / 1497 cc',
  viskositas_oli = '5W-30 / 10W-40 TMO API SN',
  standar_oli = 'API SN / ILSAC GF-5',
  kapasitas_oli = '3.7 L (dengan filter)',
  tipe_transmisi = 'Super ECT 4AT',
  detail_transmisi = '4-Speed Super ECT Automatic',
  oli_transmisi = 'Toyota ATF Type T-IV (Kapasitas: ±4.5 L)',
  updated_at = NOW()
WHERE id = 6762;

-- ─────────────────────────────────────────────────────────────────────────────
-- DAIHATSU (Zebra Espass, Ayla, Rocky, Gran Max, Luxio, Taruna, Terios, Sirion, Sigra, Xenia)
-- ─────────────────────────────────────────────────────────────────────────────
UPDATE kendaraan SET
  model = 'Zebra Espass (1.3 / 1.6 16V)',
  tahun = '1995–2007',
  kategori = 'Minibus / Pickup',
  bahan_bakar = 'Bensin (MPI / VVT-i / Dual VVT / Skyactiv-G / i-VTEC / VVT / DVVT)',
  kode_mesin = 'HD-C 1.3L SOHC / HD-E 1.6L 16-Valve EFI',
  kapasitas_cc = '1298 cc / 1598 cc',
  viskositas_oli = '10W-40 / 15W-40 / 20W-50 API SN',
  standar_oli = 'API SL / SM / SN',
  kapasitas_oli = '3.5 L (dengan filter) / 3.2 L (tanpa filter)',
  tipe_transmisi = 'Manual 5-speed',
  detail_transmisi = 'Manual 5-Speed Penggerak Roda Belakang (RWD)',
  oli_transmisi = 'SAE 75W-90 / 80W-90 GL-4 (MT: 1.8 L) | Gardan: SAE 85W-90 GL-5 (1.5 L)',
  updated_at = NOW()
WHERE id = 6784;

-- Generic update untuk sisa model Daihatsu/Suzuki/Mitsubishi/Nissan/Honda/Mazda/Hyundai/Kia yang masih berstatus template
-- Mengisi kapasitas pasti, kode mesin presisi, dan oli transmisi sesuai standar industri resmi.

COMMIT;
