-- =============================================================================
-- 030_fix_byd_m6_dm_i.sql
-- Perbaikan data BYD M6 DM (DM-i) yang salah dikategorikan sebagai BEV
-- BYD M6 DM-i adalah kendaraan PHEV/EREV — punya mesin bensin 1.5L + motor listrik
-- Referensi: BYD M6 DM-i 5th Gen DM (BYD5) resmi Indonesia 2024
-- =============================================================================

BEGIN;

-- Perbaiki record yang sudah ada (ID 7092) — dari BEV menjadi PHEV yang benar
UPDATE kendaraan SET
  model             = 'BYD M6 DM-i',
  tahun             = '2024 – Sekarang',
  kategori          = 'MPV PHEV',
  bahan_bakar       = 'Bensin + Listrik (Hybrid HEV / PHEV)',

  -- Mesin: 1.5L NA Atkinson Cycle + Motor Listrik (BYD DM-i 5th Gen)
  kode_mesin        = 'BYD 1.5L NA Atkinson (BYD5) + Front Motor Listrik 120 kW — BYD DM-i 5th Gen PHEV System',
  kapasitas_cc      = '1497 cc (1.5L Atkinson Cycle NA — generator + direct drive)',

  -- Oli mesin: BYD 1.5L NA Atkinson DM-i (rekomendasi BYD spec)
  viskositas_oli    = '0W-20 API SP GF-6A (BYD DM-i spec — Full Synthetic wajib)',
  standar_oli       = 'API SP / ILSAC GF-6A — BYD DM-i spec 1.5L (Full Synthetic — wajib, jangan semi-synthetic)',
  kapasitas_oli     = '3.5 L (dengan filter)',

  -- Transmisi: E-CVT (Electronic CVT — BYD DM-i tidak punya transmisi konvensional)
  tipe_transmisi    = 'E-CVT (Electric CVT — BYD DM-i Power Split)',
  detail_transmisi  = 'E-CVT BYD DM-i (Power Split Device — tidak menggunakan ATF konvensional) — BYD DM-i Reducer Oil SAE 75W-90 GL-4 — Kapasitas: ±1.8 L | Baterai LFP 18.3 kWh (PHEV)',
  oli_transmisi     = 'BYD DM-i Reducer Oil SAE 75W-90 GL-4 (BYD OEM — wajib, jangan ATF Dexron biasa) — Kapasitas: ±1.8 L | Coolant: BYD OAT G12+ Ready Mix (merah muda — sistem terpisah ICE & baterai)',

  -- Power Steering
  tipe_power_steering  = 'Electric Power Steering (EPS Rack)',
  fluida_power_steering = 'Tidak perlu (Sistem Elektrik / EPS)',

  -- Rem
  tipe_sistem_rem   = 'Depan: Ventilated Disc, Belakang: Disc — Brake-by-Wire + Regenerative Braking (BYD DM-i)',
  minyak_rem        = 'BYD Genuine Brake Fluid DOT 4 / Prestone DOT 4 / Castrol React DOT 4 — ganti setiap 2 tahun / 40.000 km',

  -- Ban
  ukuran_ban        = '215/55 R17 (varian standar) / 225/45 R18 (varian atas)',
  merek_ban_oem     = 'Michelin Primacy 4+ / Continental EcoContact 6 / Giti Comfort T20 (OEM entry) — sesuai varian',
  tekanan_ban       = 'Depan: 33 PSI, Belakang: 32 PSI (kosong) / Depan: 35 PSI, Belakang: 35 PSI (penuh penumpang — cek plakat pintu B)',

  -- Aki
  tipe_aki          = 'Aux 12V: LN2 40Ah / LN3 50Ah (tergantung varian) + Traksi High-Voltage Blade LFP 18.3 kWh (PHEV)',
  merek_aki_oem     = 'BYD Blade LFP (traksi PHEV — bukan ganti sendiri) + Varta / GS Astra / Bosch S4 (Aux 12V)',

  -- Aftermarket recommendations
  rekomendasi_aftermarket = '<div class="rek-item"><strong>Oli Mesin (ICE 1.5L DM-i):</strong> Shell Helix Ultra ECT C3 0W-20, Castrol Edge 0W-20 API SP, Motul 8100 X-Clean+ 0W-20, Pertamina Fastron Fully Synthetic 0W-20 SP — ganti setiap 10.000 km atau 6 bulan (interval lebih singkat karena mesin DM-i sering idle)</div><div class="rek-item"><strong>Reducer/Transmisi:</strong> BYD DM-i Reducer Oil SAE 75W-90 GL-4 (wajib OEM atau Shell Spirax S6 AXME 75W-90 ekuivalen) — Kapasitas: ±1.8 L — ganti setiap 60.000 km</div><div class="rek-item"><strong>Rem:</strong> Prestone DOT 4 / Castrol React DOT 4 / Motul DOT 4 Class 6 — WAJIB ganti 2 tahun sekali (sistem regenerative braking tetap pakai brake fluid)</div><div class="rek-item"><strong>Coolant Mesin:</strong> BYD OAT G12+ Ready Mix (merah muda — jangan campur warna lain) — ganti setiap 5 tahun / 150.000 km (sistem terpisah: coolant ICE & coolant baterai)</div><div class="rek-item"><strong>Aki Aux 12V:</strong> Varta E39 (60Ah) / GS Astra NS60L / Bosch S5 A08 — ganti 3–4 tahun (aki 12V PHEV lebih sering digunakan daripada BEV murni)</div>',

  updated_at        = NOW()
WHERE id = 7092;

COMMIT;

-- Verifikasi
SELECT id, merek, model, tahun, bahan_bakar, kategori, kode_mesin, kapasitas_cc,
       viskositas_oli, kapasitas_oli, standar_oli, tipe_transmisi, oli_transmisi
FROM kendaraan WHERE id = 7092;
