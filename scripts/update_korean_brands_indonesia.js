'use strict';
require('dotenv').config();
const pool = require('../db');

const COOLANT_HK_PINK  = 'Hyundai/Kia Long Life Coolant — Pink (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
const COOLANT_HK_GREEN = 'Hyundai/Kia Long Life Coolant — Hijau (P-OAT, Pre-Mixed 50/50)';
const COOLANT_HK_EV    = 'Hyundai/Kia Low-Conductivity EV Coolant (BSC-2 — Biru Khusus Baterai HV & Inverter; JANGAN dicampur coolant biasa)';
const ICE_TRAKSI = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

const NEW_KOREAN_MODELS = [
  {
    merek: 'GENESIS',
    model: 'G80 Electrified (RG3)',
    tahun: '2022–sekarang',
    kategori: 'Sedan Premium',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'Dual PMSM AWD 272 kW (370 PS / 700 Nm) — Platform M3 EV 800V',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear AWD (Regenerative Braking + Disconnector Actuator)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Hyundai/Genesis EV Reducer Oil SAE 70W API GL-4 (Depan ± 1.5 L, Belakang ± 2.2 L)',
    tipe_coolant: COOLANT_HK_EV,
    kapasitas_coolant: '± 12.5 – 14.0 L (Sirkuit Thermal Management Baterai HV & Dual Motor)',
    tipe_power_steering: 'Elektrik (R-MDPS / EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + Regenerative Braking',
    minyak_rem: 'DOT 4 (Low Viscosity)',
    ukuran_ban: '245/45 R19 (Depan) / 275/40 R19 (Belakang)',
    merek_ban_oem: 'Michelin Pilot Sport 4 EV',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 38 PSI',
    tipe_aki: 'LN3 / DIN 70 AGM (12V Auxiliary)',
    merek_aki_oem: 'Hankook / Delkor AGM',
    baterai_traksi: 'Lithium-ion (NMC SK On) 87.2 kWh — Arsitektur 800V Ultra-Fast Charge 350 kW, Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul DOT 4 LV</div><div class="rek-item"><strong>Aki (12V):</strong> Varta Silver Dynamic AGM LN3, Delkor AGM DIN 70</div><div class="rek-item"><strong>Coolant:</strong> WAJIB Hyundai/Kia/Genesis Genuine Low-Conductivity EV Coolant (BSC-2 Biru)</div>'
  },
  {
    merek: 'HYUNDAI',
    model: 'All New KONA Electric (SX2 — HLI Indonesia)',
    tahun: '2024–sekarang',
    kategori: 'SUV Compact',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'PMSM FWD 114.6 kW (Standard Range) / 160 kW (Long Range — 217 PS / 255 Nm)',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear (Column Shift-by-Wire + i-Pedal)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Hyundai EV Reducer Oil SAE 70W API GL-4 (± 1.5 L)',
    tipe_coolant: COOLANT_HK_EV,
    kapasitas_coolant: '± 10.5 – 12.0 L',
    tipe_power_steering: 'Elektrik (C-MDPS / EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc + Regenerative',
    minyak_rem: 'DOT 4 (Low Viscosity)',
    ukuran_ban: '215/60 R17 (Style/Prime) / 235/45 R19 (Signature/N Line)',
    merek_ban_oem: 'Nexen / Kumho / Hankook EV',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 36 PSI',
    tipe_aki: 'LN1 / DIN 45 (12V Auxiliary)',
    merek_aki_oem: 'Hankook / Delkor',
    baterai_traksi: 'Lithium-ion (NMC HLI Green Power Indonesia) 48.9 kWh (SR) / 66.0 kWh (LR, 600+ km NEDC) — 400V, Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> Prestone DOT 4, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> WAJIB Hyundai/Kia Genuine Low-Conductivity EV Coolant (BSC-2 Biru)</div>'
  },
  {
    merek: 'KIA',
    model: 'Carens 1.4 T-GDi DCT',
    tahun: '2022–2024',
    kategori: 'MPV',
    bahan_bakar: 'Bensin',
    kode_mesin: 'Kappa G4LD 1.4L 4-Silinder Turbo GDi (140 PS / 242 Nm)',
    kapasitas_cc: '1353 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '7-speed Dual Clutch Transmission (Dry DCT, FWD)',
    viskositas_oli: '0W-20 / 5W-30 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A / ACEA C2-C5',
    kapasitas_oli: '4.2 L (dengan filter)',
    oli_transmisi: 'Hyundai/Kia MTF & DCTF 70W API GL-4 (± 1.8 L)',
    tipe_coolant: COOLANT_HK_PINK,
    kapasitas_coolant: '± 5.8 L',
    tipe_power_steering: 'Elektrik (MDPS / EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Disc Brake (ABS + EBD + ESC)',
    minyak_rem: 'DOT 4',
    ukuran_ban: '205/65 R16',
    merek_ban_oem: 'MRF / Nexen / Kumho',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 35 PSI',
    tipe_aki: 'DIN 55 / LN2 (55Ah)',
    merek_aki_oem: 'Delkor / Amaron',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 0W-20/5W-30, Mobil 1 0W-20</div><div class="rek-item"><strong>Coolant:</strong> Hyundai/Kia Genuine Pink P-OAT, Zerex Asian Pink</div>'
  },
  {
    merek: 'KIA',
    model: 'Seltos 1.5 Turbo GDi (Facelift)',
    tahun: '2024–sekarang',
    kategori: 'SUV Compact',
    bahan_bakar: 'Bensin',
    kode_mesin: 'Smartstream G1.5 T-GDi 4-Silinder Turbo (160 PS / 253 Nm)',
    kapasitas_cc: '1482 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '7-speed Dual Clutch Transmission (Dry DCT, FWD)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '4.5 L (dengan filter)',
    oli_transmisi: 'Hyundai/Kia MTF & DCTF 70W API GL-4 (± 1.8 L)',
    tipe_coolant: COOLANT_HK_PINK,
    kapasitas_coolant: '± 6.0 L',
    tipe_power_steering: 'Elektrik (MDPS / EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Disc Brake (ABS + EBD + ESC)',
    minyak_rem: 'DOT 4',
    ukuran_ban: '215/60 R17',
    merek_ban_oem: 'JK Tyre / Kumho / Hankook',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: 'DIN 55 / LN2 (60Ah)',
    merek_aki_oem: 'Delkor / Hankook',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 0W-20, Mobil 1 0W-20, Motul 8100 Eco-lite 0W-20</div><div class="rek-item"><strong>Coolant:</strong> Hyundai/Kia Genuine Pink P-OAT, Zerex Asian Pink</div>'
  },
  {
    merek: 'KIA',
    model: 'Sorento 1.6T Hybrid (MQ4)',
    tahun: '2022–sekarang',
    kategori: 'SUV 7-seat',
    bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'Smartstream G1.6 T-GDi Turbo + Motor Listrik 44.2 kW (230 PS / 350 Nm)',
    kapasitas_cc: '1598 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '6-speed Automatic (Hybrid Torque Converter)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '4.8 L (dengan filter)',
    oli_transmisi: 'Hyundai/Kia ATF SP-IV (± 6.5 L)',
    tipe_coolant: 'Hyundai/Kia Pink Long Life Coolant (P-OAT 50/50) — Sirkuit Mesin & Inverter Hybrid',
    kapasitas_coolant: 'Mesin ± 6.8 L | Sirkuit Inverter/HV ± 2.0 L',
    tipe_power_steering: 'Elektrik (R-MDPS / EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + Regenerative',
    minyak_rem: 'DOT 4',
    ukuran_ban: '235/55 R19',
    merek_ban_oem: 'Continental / Kumho / Hankook',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 35 PSI',
    tipe_aki: 'Integrated 12V Li-ion / LN2 AGM',
    merek_aki_oem: 'Delkor / Hankook',
    baterai_traksi: 'Lithium-ion Polymer 1.49 kWh (270V) — Parallel Hybrid',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 0W-20, Mobil 1 0W-20</div><div class="rek-item"><strong>Coolant:</strong> Hyundai/Kia Genuine Pink P-OAT, Zerex Asian Pink</div>'
  },
  {
    merek: 'KIA',
    model: 'Timor / Sephia (S515 / S515i)',
    tahun: '1996–2001',
    kategori: 'Sedan',
    bahan_bakar: 'Bensin',
    kode_mesin: 'B5 1.5L 4-Silinder SOHC Karburator (80 PS — S515) / DOHC 16V EFI (105 PS — S515i)',
    kapasitas_cc: '1498 cc',
    tipe_transmisi: 'Manual',
    detail_transmisi: '5-speed Manual (FWD)',
    viskositas_oli: '10W-40 / 15W-40 / 20W-50',
    standar_oli: 'API SJ / SL / SN',
    kapasitas_oli: '3.5 L (dengan filter)',
    oli_transmisi: 'Manual: SAE 75W-90 / 80W-90 API GL-4 (± 2.7 L)',
    tipe_coolant: COOLANT_HK_GREEN,
    kapasitas_coolant: '± 5.5 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'ATF Dexron II / III',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '185/60 R14',
    merek_ban_oem: 'Bridgestone / GT Radial',
    tekanan_ban: 'Depan: 30 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS60L / 46B24L (45Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX7 10W-40, Pertamina Prima XP 10W-40</div><div class="rek-item"><strong>Coolant:</strong> Prestone Ready-to-Use, Zerex Asian Green</div>'
  }
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // ── HYUNDAI: 6 entri Belum terverifikasi ────────────────────────────────
    await client.query(
      `UPDATE kendaraan SET
         model = 'Accent (X3 / LC)',
         tahun = '1996–2005',
         kategori = 'Sedan',
         kode_mesin = 'G4EK / G4EB 1.5L 4-Silinder SOHC 12V Alpha (92 PS / 132 Nm)',
         kapasitas_cc = '1495 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual / 4-speed Automatic (FWD)',
         viskositas_oli = '10W-40 / 5W-30 Synthetic',
         standar_oli = 'API SL / SN',
         kapasitas_oli = '3.3 L (dengan filter)',
         oli_transmisi = 'MT: SAE 75W-85 GL-4 (± 2.1 L) / AT: Hyundai ATF SP-III',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.2 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'Hyundai PSF-3 / ATF Dexron III',
         ukuran_ban = '175/70 R13 / 185/60 R14',
         tipe_aki = 'NS60L / DIN 45 (45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6891`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Elantra (J1 / J2 / MD)',
         tahun = '1995–2015',
         kategori = 'Sedan',
         kode_mesin = 'G4DJ 1.6L / G4GB 1.8L Beta / G4NB 1.8L Nu (150 PS)',
         kapasitas_cc = '1596 cc / 1797 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '6-speed Automatic (MD) / 4AT & 5MT (J1/J2)',
         viskositas_oli = '5W-30 / 10W-40 Synthetic',
         standar_oli = 'API SN / SP',
         kapasitas_oli = '4.0 L (dengan filter)',
         oli_transmisi = 'AT: Hyundai ATF SP-IV (MD) / SP-III (lama) | MT: 75W-85 GL-4',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.8 L',
         tipe_power_steering = 'Elektrik (MD) / Hidrolik (J1/J2)',
         fluida_power_steering = 'EPS (MD) / ATF Dexron III (J1/J2)',
         ukuran_ban = '205/55 R16',
         tipe_aki = 'DIN 55 / LN2 (55Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6893`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'i20 CRDi Diesel (PB)',
         tahun = '2009–2013',
         kategori = 'Hatchback',
         kode_mesin = 'D4FC 1.4L 4-Silinder DOHC U2 CRDi Turbo Diesel (90 PS / 220 Nm)',
         kapasitas_cc = '1396 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '6-speed Manual (FWD)',
         viskositas_oli = '5W-30 / 5W-40 Full Synthetic Diesel',
         standar_oli = 'API CI-4 / ACEA B4-C3',
         kapasitas_oli = '5.3 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 75W-85 API GL-4 (± 1.9 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.8 L',
         tipe_power_steering = 'Elektrik (MDPS / EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '185/60 R15',
         tipe_aki = 'DIN 60 / LN2 (60Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6898`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Matrix 1.6 (FC)',
         tahun = '2001–2009',
         kategori = 'Compact MPV',
         kode_mesin = 'G4ED 1.6L 4-Silinder DOHC 16V Alpha II (103 PS / 141 Nm)',
         kapasitas_cc = '1599 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed Automatic / 5-speed Manual (FWD)',
         viskositas_oli = '5W-30 / 10W-40 Synthetic',
         standar_oli = 'API SL / SN',
         kapasitas_oli = '3.3 L (dengan filter)',
         oli_transmisi = 'AT: Hyundai ATF SP-III (± 6.1 L) / MT: SAE 75W-85 GL-4',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'Hyundai PSF-3 / ATF Dexron III',
         ukuran_ban = '195/55 R15',
         tipe_aki = 'DIN 55 / NS60L (45Ah–55Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6912`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Sonata 2.4 (YF / LF)',
         tahun = '2011–2017',
         kategori = 'Sedan Premium',
         kode_mesin = 'G4KE 2.4L 4-Silinder DOHC Theta II MPI (178 PS / 228 Nm)',
         kapasitas_cc = '2359 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '6-speed Shiftronic Automatic + Paddle Shift (FWD)',
         viskositas_oli = '5W-30 / 5W-40 Full Synthetic',
         standar_oli = 'API SN / SP, ILSAC GF-5 / GF-6A',
         kapasitas_oli = '4.6 L (dengan filter)',
         oli_transmisi = 'Hyundai Genuine ATF SP-IV (± 7.3 L total)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 6.8 L',
         tipe_power_steering = 'Elektrik (MDPS / EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '215/55 R17 / 225/45 R18',
         tipe_aki = 'DIN 60 / LN2 (60Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6900`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Verna 1.5 (LC)',
         tahun = '2001–2005',
         kategori = 'Sedan',
         kode_mesin = 'G4EB 1.5L 4-Silinder SOHC 12V Alpha (92 PS / 132 Nm)',
         kapasitas_cc = '1495 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual / 4-speed Automatic (FWD)',
         viskositas_oli = '10W-40 / 5W-30 Synthetic',
         standar_oli = 'API SL / SN',
         kapasitas_oli = '3.3 L (dengan filter)',
         oli_transmisi = 'MT: SAE 75W-85 GL-4 (± 2.1 L) / AT: Hyundai ATF SP-III',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.2 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'Hyundai PSF-3 / ATF Dexron III',
         ukuran_ban = '175/70 R13',
         tipe_aki = 'NS60L / DIN 45 (45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6902`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    // ── KIA: 6 entri Belum terverifikasi ────────────────────────────────────
    await client.query(
      `UPDATE kendaraan SET
         model = 'Optima 2.4 (TF)',
         tahun = '2012–2016',
         kategori = 'Sedan Premium',
         kode_mesin = 'G4KE 2.4L 4-Silinder DOHC Theta II MPI (178 PS / 228 Nm)',
         kapasitas_cc = '2359 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '6-speed Automatic + Paddle Shift (FWD)',
         viskositas_oli = '5W-30 / 5W-40 Full Synthetic',
         standar_oli = 'API SN / SP',
         kapasitas_oli = '4.6 L (dengan filter)',
         oli_transmisi = 'Hyundai/Kia ATF SP-IV (± 7.3 L total)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 6.8 L',
         tipe_power_steering = 'Elektrik (MDPS / EPS)',
         fluida_power_steering = 'Tidak menggunakan fluida (EPS)',
         ukuran_ban = '225/45 R18',
         tipe_aki = 'DIN 60 / LN2 (60Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6916`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Pride 1.4 (JB)',
         tahun = '2005–2011',
         kategori = 'Hatchback/Sedan',
         kode_mesin = 'G4EE 1.4L 4-Silinder DOHC 16V Alpha II (97 PS / 125 Nm)',
         kapasitas_cc = '1399 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual / 4-speed Automatic (FWD)',
         viskositas_oli = '5W-30 / 10W-40 Synthetic',
         standar_oli = 'API SL / SN',
         kapasitas_oli = '3.3 L (dengan filter)',
         oli_transmisi = 'MT: SAE 75W-85 GL-4 (± 1.9 L) / AT: Hyundai/Kia ATF SP-III',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.2 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'PSF-3 / ATF Dexron III',
         ukuran_ban = '185/65 R14',
         tipe_aki = 'NS60L / DIN 45 (45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6917`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Sedona / Carnival 2.5 V6 Bensin (KV-II)',
         tahun = '2000–2006',
         kategori = 'MPV Premium',
         kode_mesin = 'K5 2.5L V6 DOHC 24-Valve (165 PS / 220 Nm)',
         kapasitas_cc = '2497 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed / 5-speed Automatic (FWD)',
         viskositas_oli = '10W-40 / 5W-30 Synthetic',
         standar_oli = 'API SL / SN',
         kapasitas_oli = '4.8 L (dengan filter)',
         oli_transmisi = 'ATF Dexron III / Hyundai-Kia SP-III (± 8.5 L total)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 9.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron III',
         ukuran_ban = '215/65 R15',
         tipe_aki = '80D26L / DIN 70 (70Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6929`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Sedona / Carnival 2.9 CRDi Diesel (KV-II)',
         tahun = '2000–2006',
         kategori = 'MPV Premium',
         kode_mesin = 'J3 2.9L 4-Silinder DOHC Common-Rail Turbo Diesel (144 PS / 310 Nm)',
         kapasitas_cc = '2902 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed / 5-speed Automatic / 5-speed Manual (FWD)',
         viskositas_oli = '10W-40 / 15W-40 Diesel Synthetic',
         standar_oli = 'API CF-4 / CI-4',
         kapasitas_oli = '6.6 L (dengan filter)',
         oli_transmisi = 'AT: ATF Dexron III / SP-III (± 8.5 L) | MT: SAE 75W-85 GL-4',
         tipe_coolant = $1,
         kapasitas_coolant = '± 10.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron III',
         ukuran_ban = '215/65 R15',
         tipe_aki = '95D31L / DIN 80 (80Ah–90Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6930`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Shuma 1.8 (FB)',
         tahun = '2000–2004',
         kategori = 'Hatchback',
         kode_mesin = 'T8D 1.8L 4-Silinder DOHC 16V (110 PS / 152 Nm)',
         kapasitas_cc = '1793 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed Automatic / 5-speed Manual (FWD)',
         viskositas_oli = '10W-40 / 5W-30 Synthetic',
         standar_oli = 'API SL / SN',
         kapasitas_oli = '3.6 L (dengan filter)',
         oli_transmisi = 'AT: ATF Dexron III (± 6.5 L) / MT: SAE 75W-90 GL-4',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.8 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         ukuran_ban = '185/65 R14',
         tipe_aki = 'NS60L / 55D23L (45Ah–60Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6918`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Spectra 1.5 / 1.8 (FB)',
         tahun = '2001–2004',
         kategori = 'Sedan',
         kode_mesin = 'S5D 1.5L / T8D 1.8L 4-Silinder DOHC 16V (105–110 PS)',
         kapasitas_cc = '1493 cc / 1793 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual / 4-speed Automatic (FWD)',
         viskositas_oli = '10W-40 / 5W-30 Synthetic',
         standar_oli = 'API SL / SN',
         kapasitas_oli = '3.6 L (dengan filter)',
         oli_transmisi = 'MT: SAE 75W-90 GL-4 (± 2.7 L) / AT: ATF Dexron III',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.8 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         ukuran_ban = '185/65 R14',
         tipe_aki = 'NS60L (45Ah)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6919`,
      [COOLANT_HK_GREEN, ICE_TRAKSI]
    );

    // ── Hapus 5 duplikat aman (cek differential dulu) ───────────────────────
    const toDelete = [
      6913, // HYUNDAI Staria (duplikat 6551)
      6909, // HYUNDAI SantaFe Diesel (duplikat 6266)
      6928, // KIA Pregio Diesel (100% identik 6927)
      6923, // KIA Carnival Diesel (duplikat 6275)
      6924  // KIA Grand Carnival (duplikat 6275)
    ];
    const diffCheck = await client.query(
      'SELECT kendaraan_id, COUNT(*)::int AS cnt FROM kendaraan_differential WHERE kendaraan_id = ANY($1::int[]) GROUP BY kendaraan_id',
      [toDelete]
    );
    const blocked = new Set(diffCheck.rows.map(r => r.kendaraan_id));
    const safeDelete = toDelete.filter(id => !blocked.has(id));
    let delCount = 0;
    if (safeDelete.length) {
      const delRes = await client.query('DELETE FROM kendaraan WHERE id = ANY($1::int[]) RETURNING id, merek, model', [safeDelete]);
      delCount = delRes.rowCount;
      console.log(`Dihapus ${delCount} duplikat merek Korea.`);
    }

    // ── Insert 6 model Korea yang belum ada ─────────────────────────────────
    let inserted = 0;
    for (const v of NEW_KOREAN_MODELS) {
      const exists = await client.query(
        'SELECT id FROM kendaraan WHERE merek ILIKE $1 AND model ILIKE $2 LIMIT 1',
        [v.merek, v.model]
      );
      if (exists.rows.length > 0) continue;

      await client.query(
        `INSERT INTO kendaraan
           (merek, model, tahun, kategori, bahan_bakar, kode_mesin,
            kapasitas_cc, tipe_transmisi, detail_transmisi, viskositas_oli,
            standar_oli, kapasitas_oli, oli_transmisi,
            tipe_coolant, kapasitas_coolant,
            tipe_power_steering, fluida_power_steering,
            tipe_sistem_rem, minyak_rem, ukuran_ban, merek_ban_oem, tekanan_ban,
            tipe_aki, merek_aki_oem, baterai_traksi, rekomendasi_aftermarket)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26)`,
        [
          v.merek, v.model, v.tahun, v.kategori, v.bahan_bakar, v.kode_mesin,
          v.kapasitas_cc, v.tipe_transmisi, v.detail_transmisi, v.viskositas_oli,
          v.standar_oli, v.kapasitas_oli, v.oli_transmisi,
          v.tipe_coolant, v.kapasitas_coolant,
          v.tipe_power_steering, v.fluida_power_steering,
          v.tipe_sistem_rem, v.minyak_rem, v.ukuran_ban, v.merek_ban_oem, v.tekanan_ban,
          v.tipe_aki, v.merek_aki_oem, v.baterai_traksi, v.rekomendasi_aftermarket
        ]
      );
      inserted++;
    }

    const stats = await client.query(`
      SELECT merek, COUNT(*)::int AS total,
             COUNT(*) FILTER (WHERE kode_mesin ILIKE '%Belum terverifikasi%' OR tipe_transmisi ILIKE '%Belum terverifikasi%')::int AS unverified
      FROM kendaraan
      WHERE merek ~* '^(hyundai|kia|genesis)$'
      GROUP BY merek ORDER BY merek
    `);

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model Korea baru, 12 data diperbaiki, ${delCount} duplikat dihapus.`);
    console.table(stats.rows);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Error:', err);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

main();
