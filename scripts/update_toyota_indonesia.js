'use strict';
require('dotenv').config();
const pool = require('../db');

const COOLANT_TOYOTA_ICE = 'Toyota Super Long Life Coolant (SLLC) — Pink / Merah Muda (P-OAT, Pre-Mixed 50/50, Bebas Silikat & Borat)';
const COOLANT_TOYOTA_HYB = 'Mesin: Toyota Super Long Life Coolant (SLLC) Pink (P-OAT 50/50) | Inverter Hybrid: Toyota SLLC Pink (Sirkuit Terpisah)';
const ICE_TRAKSI = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

const NEW_TOYOTA_MODELS = [
  {
    merek: 'TOYOTA',
    model: 'GR Corolla (E210)',
    tahun: '2023–sekarang',
    kategori: 'Hot Hatch',
    bahan_bakar: 'Bensin',
    kode_mesin: 'G16E-GTS 1.6L 3-Silinder DOHC 12V Turbocharged (300 PS / 370–400 Nm)',
    kapasitas_cc: '1618 cc',
    tipe_transmisi: 'Manual',
    detail_transmisi: '6-speed iMT Manual / 8-speed GR-DAT Automatic (GR-FOUR AWD + Torsen LSD)',
    viskositas_oli: '0W-20 Full Synthetic (Track: 0W-30 / 5W-30)',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '4.3 L (dengan filter)',
    oli_transmisi: 'MT: Toyota Genuine Gear Oil LV 75W API GL-4 (± 2.4 L) / 8AT: Toyota ATF WS',
    tipe_coolant: COOLANT_TOYOTA_ICE,
    kapasitas_coolant: '± 6.6 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: 356mm 4-Piston Ventilated Slotted Disc, Belakang: 297mm 2-Piston Disc',
    minyak_rem: 'DOT 4 (High Boiling Point)',
    ukuran_ban: '235/40 ZR18',
    merek_ban_oem: 'Michelin Pilot Sport 4',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 33 PSI',
    tipe_aki: 'LN2 / DIN 60 (12V — di bagasi)',
    merek_aki_oem: 'GS Yuasa / Panasonic',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota GR Motor Oil 0W-20, Mobil 1 0W-20, Motul 300V 0W-20/5W-30</div><div class="rek-item"><strong>Rem:</strong> Motul RBF 600, ATE TYP 200 DOT 4</div><div class="rek-item"><strong>Coolant:</strong> Toyota Genuine SLLC Pink, Aisin SLLC Pink</div>'
  },
  {
    merek: 'TOYOTA',
    model: 'Land Cruiser 300 (J300 — VX-R / GR Sport)',
    tahun: '2022–sekarang',
    kategori: 'SUV Off-road',
    bahan_bakar: 'Diesel',
    kode_mesin: 'F33A-FTV 3.3L V6 Twin-Turbo Common-Rail Diesel Euro 4 (305 PS / 700 Nm)',
    kapasitas_cc: '3346 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '10-speed Direct Shift Automatic (Full-Time 4WD + Diff Lock)',
    viskositas_oli: '0W-20 / 5W-30 Low-SAPS Full Synthetic (DPF Compatible)',
    standar_oli: 'ACEA C2 / C5 / JASO DL-1 / API CK-4',
    kapasitas_oli: '6.7 L (dengan filter)',
    oli_transmisi: 'Toyota Genuine ATF WS (± 10.5 L total)',
    tipe_coolant: COOLANT_TOYOTA_ICE,
    kapasitas_coolant: '± 13.5 L (Mesin + Intercooler Cairan)',
    tipe_power_steering: 'Hidrolik + Elektrik (VFC Hydraulic + EPS Actuator)',
    fluida_power_steering: 'Toyota Genuine PSF / ATF Dexron III',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc (ABS + EBD + Crawl Control)',
    minyak_rem: 'DOT 3 / DOT 4 (Toyota Genuine)',
    ukuran_ban: '265/55 R20 (VX-R) / 265/65 R18 (GR Sport)',
    merek_ban_oem: 'Dunlop Grandtrek / Yokohama Geolandar',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: 'LN4 / DIN 80–95 (12V Heavy Duty)',
    merek_aki_oem: 'GS Yuasa / Panasonic',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota Motor Oil 0W-20/5W-30 DL-1, Mobil 1 ESP 5W-30, Shell Helix Ultra ECT C3 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Toyota ATF WS, Aisin AFW+</div><div class="rek-item"><strong>Coolant:</strong> Toyota Genuine SLLC Pink, Aisin SLLC Pink</div>'
  },
  {
    merek: 'TOYOTA',
    model: 'All New Vios (Gen 4 / AC100)',
    tahun: '2022–sekarang',
    kategori: 'Sedan',
    bahan_bakar: 'Bensin',
    kode_mesin: '2NR-VE 1.5L 4-Silinder DOHC Dual VVT-i (106 PS / 138 Nm)',
    kapasitas_cc: '1496 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Dual-Mode CVT (D-CVT, FWD — Platform DNGA)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '3.6 L (dengan filter)',
    oli_transmisi: 'Toyota Genuine CVT Fluid FE / Daihatsu Amix CVTF-DFE (± 3.5 L kuras)',
    tipe_coolant: COOLANT_TOYOTA_ICE,
    kapasitas_coolant: '± 5.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD + EPB)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '205/50 R17 (G) / 195/60 R16 (E)',
    merek_ban_oem: 'Dunlop / Bridgestone',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: 'NS40ZL / 44B19L (38Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota Motor Oil 0W-20, Shell Helix Ultra 0W-20, Mobil 1 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Toyota CVT Fluid FE, Aisin CFEx</div><div class="rek-item"><strong>Coolant:</strong> Toyota Genuine SLLC Pink, Aisin SLLC Pink, Zerex Asian Red/Pink</div>'
  },
  {
    merek: 'TOYOTA',
    model: 'All New Agya 1.2 G (Gen 2 / A350)',
    tahun: '2023–sekarang',
    kategori: 'LCGC Hatchback',
    bahan_bakar: 'Bensin',
    kode_mesin: 'WA-VE 1.2L 3-Silinder DOHC Dual VVT-i (88 PS / 113 Nm)',
    kapasitas_cc: '1198 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Dual-Mode CVT (D-CVT) / 5-speed Manual (Platform DNGA)',
    viskositas_oli: '0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '3.1 L (dengan filter)',
    oli_transmisi: 'CVT: Toyota CVT Fluid FE (± 3.2 L) / MT: SAE 75W-80 GL-4 (± 1.5 L)',
    tipe_coolant: COOLANT_TOYOTA_ICE,
    kapasitas_coolant: '± 4.2 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD + VSC)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '175/65 R14',
    merek_ban_oem: 'Dunlop Enasave / Bridgestone Ecopia',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: 'NS40ZL / 34B19L (35Ah)',
    merek_aki_oem: 'GS Astra / Incoe',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota Motor Oil 0W-20, Shell Helix Ultra 0W-20, Pertamina Fastron EcoGreen 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Toyota CVT Fluid FE, Aisin CFEx</div><div class="rek-item"><strong>Coolant:</strong> Toyota Genuine SLLC Pink, Aisin SLLC Pink</div>'
  },
  {
    merek: 'TOYOTA',
    model: 'All New Camry 2.5 HEV (XV80)',
    tahun: '2025–sekarang',
    kategori: 'Sedan Premium',
    bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'A25A-FXS 2.5L 4-Silinder Dynamic Force + Motor Listrik (THS Gen 5 — 227 PS)',
    kapasitas_cc: '2487 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'e-CVT (Toyota Hybrid System Gen 5)',
    viskositas_oli: '0W-16 / 0W-20 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6B',
    kapasitas_oli: '4.5 L (dengan filter)',
    oli_transmisi: 'Toyota Genuine ATF WS / e-Transaxle Fluid TE (± 4.0 L)',
    tipe_coolant: COOLANT_TOYOTA_HYB,
    kapasitas_coolant: 'Mesin ± 6.8 L | Sirkuit Inverter/HV ± 1.8 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc + Regenerative Braking',
    minyak_rem: 'DOT 3 / DOT 4 (Toyota Genuine)',
    ukuran_ban: '235/45 R18',
    merek_ban_oem: 'Bridgestone Turanza / Michelin',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 35 PSI',
    tipe_aki: 'LN2 / DIN 60 (12V Auxiliary — di bagasi)',
    merek_aki_oem: 'GS Yuasa / Panasonic',
    baterai_traksi: 'Lithium-ion 1.0 kWh (251.6V) — Toyota Hybrid System Gen 5, Pendingin Udara',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota Motor Oil 0W-16/0W-20, Mobil 1 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Toyota ATF WS, Aisin AFW+</div><div class="rek-item"><strong>Coolant:</strong> Toyota Genuine SLLC Pink, Aisin SLLC Pink</div>'
  },
  {
    merek: 'TOYOTA',
    model: 'Corolla Altis 1.8 Bensin (E170 / E210)',
    tahun: '2014–sekarang',
    kategori: 'Sedan',
    bahan_bakar: 'Bensin',
    kode_mesin: '2ZR-FE 1.8L 4-Silinder DOHC Dual VVT-i (140–151 PS / 172 Nm)',
    kapasitas_cc: '1798 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: '7-speed Sequential CVT (Super CVT-i) / 6-speed MT (E170 G)',
    viskositas_oli: '0W-20 / 5W-30 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '4.2 L (dengan filter)',
    oli_transmisi: 'Toyota Genuine CVT Fluid FE (± 4.0 L kuras)',
    tipe_coolant: COOLANT_TOYOTA_ICE,
    kapasitas_coolant: '± 5.6 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD + VSC)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '215/45 R17 / 205/55 R16',
    merek_ban_oem: 'Michelin / Dunlop / Bridgestone',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: 'NS60L / 46B24L / LN1 (45Ah)',
    merek_aki_oem: 'GS Astra / Panasonic',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota Motor Oil 0W-20, Mobil 1 0W-20, Shell Helix Ultra 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Toyota CVT Fluid FE, Aisin CFEx</div><div class="rek-item"><strong>Coolant:</strong> Toyota Genuine SLLC Pink, Aisin SLLC Pink</div>'
  },
  {
    merek: 'TOYOTA',
    model: 'Hilux GR Sport 2.8L 4x4',
    tahun: '2022–sekarang',
    kategori: 'Pickup Double/Single Cabin',
    bahan_bakar: 'Diesel',
    kode_mesin: '1GD-FTV 2.8L 4-Silinder VNT Intercooler Common-Rail Diesel (204 PS / 500 Nm)',
    kapasitas_cc: '2755 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '6-speed Automatic + Paddle Shift (Part-Time 4WD + Rear Diff Lock)',
    viskositas_oli: '5W-30 / 0W-30 Low-SAPS Full Synthetic (DPF Compatible)',
    standar_oli: 'ACEA C2 / C3 / JASO DL-1 / API CK-4',
    kapasitas_oli: '7.5 L (dengan filter)',
    oli_transmisi: 'Toyota Genuine ATF WS (± 9.5 L total)',
    tipe_coolant: COOLANT_TOYOTA_ICE,
    kapasitas_coolant: '± 9.8 L',
    tipe_power_steering: 'Hidrolik (VFC Hydraulic)',
    fluida_power_steering: 'Toyota Genuine PSF / ATF Dexron III',
    tipe_sistem_rem: 'Depan: Ventilated Disc (GR Caliper), Belakang: Ventilated Disc',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '265/65 R17',
    merek_ban_oem: 'BFGoodrich / Dunlop Grandtrek AT',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 35–42 PSI',
    tipe_aki: 'LN3 / 80D26L (75Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Toyota Motor Oil 5W-30 DL-1, Mobil 1 ESP 5W-30, Shell Helix Ultra ECT C3 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Toyota ATF WS, Aisin AFW+</div><div class="rek-item"><strong>Coolant:</strong> Toyota Genuine SLLC Pink, Aisin SLLC Pink</div>'
  },
  {
    merek: 'TOYOTA',
    model: 'Dyna (115 / 130 / 136 HT Euro 4)',
    tahun: '2007–sekarang',
    kategori: 'Pickup',
    bahan_bakar: 'Diesel',
    kode_mesin: 'N04C-WY / W04D 4.0L 4-Silinder Common-Rail Turbo Diesel Intercooler (115–136 PS)',
    kapasitas_cc: '4009 cc',
    tipe_transmisi: 'Manual',
    detail_transmisi: '5-speed / 6-speed Heavy-Duty Manual (RWD)',
    viskositas_oli: '15W-40 / 10W-40 Heavy-Duty Diesel (Euro 4: 10W-30 / 15W-40 CK-4)',
    standar_oli: 'API CI-4 / CJ-4 / CK-4 / JASO DH-2',
    kapasitas_oli: '7.5 – 8.2 L (dengan filter)',
    oli_transmisi: 'Manual: SAE 80W-90 / 75W-90 API GL-4 (± 3.8 L)',
    tipe_coolant: COOLANT_TOYOTA_ICE,
    kapasitas_coolant: '± 13.0 – 15.0 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'ATF Dexron III / Toyota PSF',
    tipe_sistem_rem: 'Depan & Belakang: Drum Brake (Vacuum/Air-Over Hydraulic + Exhaust Brake)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '7.50-16-14PR',
    merek_ban_oem: 'Bridgestone / Gajah Tunggal',
    tekanan_ban: 'Depan: 80–90 PSI, Belakang: 90–100 PSI (sesuai muatan)',
    tipe_aki: '2x N50Z / N70Z (24V System — Seri 2 Aki 12V)',
    merek_aki_oem: 'GS Astra / Incoe Heavy Duty',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Pertamina Meditran SX Bio / Fastron Diesel, Shell Rimula R4 X / R5 E 15W-40, Mobil Delvac MX</div><div class="rek-item"><strong>Transmisi:</strong> Pertamina Rored EPA 90, Shell Spirax S2 G 80W-90</div><div class="rek-item"><strong>Coolant:</strong> Toyota SLLC Pink / Heavy-Duty OAT Coolant</div>'
  },
  {
    merek: 'TOYOTA',
    model: 'Starlet (EP81 / Kapsul)',
    tahun: '1990–1998',
    kategori: 'Hatchback',
    bahan_bakar: 'Bensin',
    kode_mesin: '2E 1.3L 4-Silinder SOHC 12V Karburator (75–82 PS)',
    kapasitas_cc: '1295 cc',
    tipe_transmisi: 'Manual',
    detail_transmisi: '5-speed Manual (FWD)',
    viskositas_oli: '10W-40 / 15W-40 / 20W-50',
    standar_oli: 'API SG / SJ / SL / SN',
    kapasitas_oli: '3.2 L (dengan filter)',
    oli_transmisi: 'Manual: SAE 75W-90 / 80W-90 API GL-4 (± 2.4 L)',
    tipe_coolant: 'Toyota Long Life Coolant (LLC) Merah / Super Long Life Coolant (SLLC) Pink (P-OAT 50/50)',
    kapasitas_coolant: '± 4.5 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'ATF Dexron II / Dexron III',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '165/70 R13 / 175/65 R14',
    merek_ban_oem: 'Bridgestone / Dunlop',
    tekanan_ban: 'Depan: 30 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS40ZL / 34B19L (35Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX5 15W-40 / HX7 10W-40, Pertamina Mesran Super / Prima XP 10W-40</div><div class="rek-item"><strong>Coolant:</strong> Toyota LLC Merah / SLLC Pink, Prestone Ready-to-Use</div>'
  }
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Perbaiki Fortuner 2TR-FE (6140) dari Diesel -> Bensin
    await client.query(
      `UPDATE kendaraan SET
         model = 'Fortuner 2.7 Bensin (Gen 1)',
         bahan_bakar = 'Bensin',
         kode_mesin = '2TR-FE 2.7L 4-Silinder DOHC VVT-i (160 PS / 241 Nm)',
         kapasitas_cc = '2694 cc',
         updated_at = NOW()
       WHERE id = 6140`
    );

    // 2. Perbaiki Kijang Innova Reborn 1TR-FE (6136) dari Diesel -> Bensin
    await client.query(
      `UPDATE kendaraan SET
         model = 'Kijang Innova Reborn 2.0 Bensin',
         bahan_bakar = 'Bensin',
         kode_mesin = '1TR-FE 2.0L 4-Silinder DOHC Dual VVT-i (139 PS / 183 Nm)',
         kapasitas_cc = '1998 cc',
         updated_at = NOW()
       WHERE id = 6136`
    );

    // 3. Perbaiki Etios Valco (6158): 3NR-FE 1.2L (bukan 2NR-FE!)
    await client.query(
      `UPDATE kendaraan SET
         kode_mesin = '3NR-FE 1.2L 4-Silinder DOHC 16V (80 PS / 104 Nm)',
         kapasitas_cc = '1197 cc',
         updated_at = NOW()
       WHERE id = 6158`
    );

    // 4. Perbaiki Land Cruiser Diesel (6722) -> LC 80 / 100 Diesel
    await client.query(
      `UPDATE kendaraan SET
         model = 'Land Cruiser 80 / 100 Diesel (HDJ80 / HDJ100)',
         tahun = '1990–2007',
         kode_mesin = '1HD-T / 1HD-FT / 1HD-FTE 4.2L 6-Silinder Turbo Diesel (165–205 PS)',
         kapasitas_cc = '4164 cc',
         viskositas_oli = '15W-40 / 10W-40 Heavy-Duty Diesel',
         standar_oli = 'API CF-4 / CI-4',
         kapasitas_oli = '9.3 – 10.5 L (dengan filter)',
         kapasitas_coolant = '± 12.5 L',
         updated_at = NOW()
       WHERE id = 6722`
    );

    // 5. Perbaiki Land Cruiser Prado Diesel (6728) -> Prado J150 Diesel
    await client.query(
      `UPDATE kendaraan SET
         model = 'Land Cruiser Prado Diesel (J150)',
         tahun = '2009–2023',
         kode_mesin = '1KD-FTV 3.0L (173 PS) / 1GD-FTV 2.8L D-4D Turbo Diesel (204 PS)',
         kapasitas_cc = '2982 cc / 2755 cc',
         viskositas_oli = '5W-30 / 10W-30 Low-SAPS (DPF Compatible)',
         standar_oli = 'API CI-4 / CK-4 / JASO DL-1',
         kapasitas_oli = '7.0 – 7.5 L (dengan filter)',
         kapasitas_coolant = '± 10.5 L',
         updated_at = NOW()
       WHERE id = 6728`
    );

    // 6. Hapus baris salah/duplikat yang aman (cek differential dulu)
    const toDelete = [
      6689, // Etios Valcao 1.2 MT (typo duplikat 6158)
      6723, // Land Cruiser Diesel LX 470 (salah — LX 470 adalah Bensin V8, sudah ada di 6725)
      6724, // Land Cruiser Diesel LX 570 (salah — LX 570 adalah Bensin V8, sudah ada di 6726)
      6766, // NAV1 (2.0 G / V) (duplikat 6335)
      6732, // Grand Innova (duplikat identik 6735)
      6733, // Innova (duplikat identik 6735)
      6736  // New Kijang Innova (salah tahun 1997-2004 Kapsul)
    ];
    const diffCheck = await client.query(
      'SELECT kendaraan_id, COUNT(*)::int AS cnt FROM kendaraan_differential WHERE kendaraan_id = ANY($1::int[]) GROUP BY kendaraan_id',
      [toDelete]
    );
    if (diffCheck.rows.length > 0) {
      throw new Error('Abort: ada differential pada ID yang akan dihapus: ' + JSON.stringify(diffCheck.rows));
    }
    const delRes = await client.query('DELETE FROM kendaraan WHERE id = ANY($1::int[]) RETURNING id, model', [toDelete]);
    console.log(`Dihapus ${delRes.rowCount} duplikat/salah entri Toyota.`);

    // 7. Insert 9 model Toyota yang belum ada
    let inserted = 0;
    for (const v of NEW_TOYOTA_MODELS) {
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

    const totalToyota = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'toyota'");
    const unverified = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'toyota' AND kode_mesin ILIKE '%Belum terverifikasi%'");

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model Toyota baru, 5 data diperbaiki, ${delRes.rowCount} duplikat/salah entri dihapus.`);
    console.log(`📦 Total data TOYOTA sekarang: ${totalToyota.rows[0].cnt} | Belum terverifikasi: ${unverified.rows[0].cnt}`);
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
