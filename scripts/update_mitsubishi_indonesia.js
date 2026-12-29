'use strict';
require('dotenv').config();
const pool = require('../db');

const COOLANT_MITSU_BLUE  = 'Mitsubishi Super Long Life Coolant (SLLC) — Biru (P-OAT, Pre-Mixed 50/50, Bebas Silikat)';
const COOLANT_MITSU_GREEN = 'Mitsubishi Long Life Coolant (LLC) — Hijau (P-OAT 50/50)';
const ICE_TRAKSI = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

const NEW_MITSU_MODELS = [
  {
    merek: 'MITSUBISHI',
    model: 'L100 EV (Minicab MiEV)',
    tahun: '2024–sekarang',
    kategori: 'Minibus',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'PMSM Motor Listrik Y4F1 31 kW (42 PS / 195 Nm) — RWD Commercial EV',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear (EV, Regenerative Braking)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Mitsubishi EV Reduction Gear Oil (ATF SP-III / EV Spec, ± 1.0 L)',
    tipe_coolant: 'Mitsubishi Super Long Life Coolant (SLLC) EV — Biru (Sirkuit Inverter & Motor Listrik)',
    kapasitas_coolant: '± 3.5 – 4.5 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Solid Disc, Belakang: Drum (ABS + EBD)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '145/80 R12 80/78N LT',
    merek_ban_oem: 'Dunlop / Bridgestone',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 42–50 PSI (sesuai muatan)',
    tipe_aki: 'NS40ZL / 34B19L (12V Auxiliary)',
    merek_aki_oem: 'GS Yuasa',
    baterai_traksi: 'Lithium-ion 20.1 kWh (330V) — Jarak Tempuh 180 km WLTC, Pendingin Udara/AC',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> Prestone DOT 4, STP DOT 4</div><div class="rek-item"><strong>Aki (12V):</strong> GS Astra NS40ZL, Yuasa 34B19L</div><div class="rek-item"><strong>Coolant:</strong> Mitsubishi Genuine SLLC Blue</div>'
  },
  {
    merek: 'MITSUBISHI',
    model: 'Colt L300 Euro 4 (4N14)',
    tahun: '2022–sekarang',
    kategori: 'Pickup',
    bahan_bakar: 'Diesel',
    kode_mesin: '4N14 2.2L 4-Silinder DOHC 16V Common-Rail Turbo Intercooler Euro 4 (99.25 PS / 200 Nm)',
    kapasitas_cc: '2268 cc',
    tipe_transmisi: 'Manual',
    detail_transmisi: '5-speed Manual (RWD)',
    viskositas_oli: '5W-30 / 10W-30 Low-SAPS Full Synthetic (DPF/Euro 4)',
    standar_oli: 'ACEA C2 / C3 / JASO DL-1 / API CK-4',
    kapasitas_oli: '6.3 L (dengan filter)',
    oli_transmisi: 'Manual: SAE 75W-85 / 75W-90 API GL-4 (± 2.3 L)',
    tipe_coolant: COOLANT_MITSU_BLUE,
    kapasitas_coolant: '± 7.8 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'Mitsubishi PSF / ATF Dexron III',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '185 R14 C 8PR',
    merek_ban_oem: 'Bridgestone / Dunlop',
    tekanan_ban: 'Depan: 35–40 PSI, Belakang: 50–65 PSI (sesuai muatan)',
    tipe_aki: '80D26R / N70 (70Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mitsubishi Genuine Oil 5W-30 DL-1, Shell Helix Ultra ECT C3 5W-30, Mobil 1 ESP 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Shell Spirax S4 G 75W-90 GL-4, Pertamina Rored EPA 75W-90</div><div class="rek-item"><strong>Coolant:</strong> Mitsubishi SLLC Blue, Aisin SLLC Blue</div>'
  },
  {
    merek: 'MITSUBISHI',
    model: 'New Xpander & Xpander Cross 1.5 CVT (Facelift)',
    tahun: '2021–sekarang',
    kategori: 'MPV',
    bahan_bakar: 'Bensin',
    kode_mesin: '4A91 1.5L 4-Silinder DOHC 16V MIVEC (105 PS / 141 Nm)',
    kapasitas_cc: '1499 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'Eco-CVT (Jatco CVT8 — Simulasi 8-Speed, FWD)',
    viskositas_oli: '0W-20 / 5W-30 Full Synthetic',
    standar_oli: 'API SP / ILSAC GF-6A',
    kapasitas_oli: '4.0 L (dengan filter)',
    oli_transmisi: 'Mitsubishi Genuine CVTF-J4 (± 3.8 L kuras / ± 7.1 L total)',
    tipe_coolant: COOLANT_MITSU_BLUE,
    kapasitas_coolant: '± 5.5 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD + EPB)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '205/55 R17 (Ultimate/Cross) / 195/65 R16 (Exceed/GLS)',
    merek_ban_oem: 'Dunlop Enasave EC300+ / Bridgestone',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 35 PSI',
    tipe_aki: 'NS60L / 46B24L (45Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mitsubishi Genuine Oil 0W-20, Shell Helix Ultra 0W-20, Mobil 1 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> Mitsubishi CVTF-J4, Idemitsu CVTF Type N3/J4, Aisin CFEx</div><div class="rek-item"><strong>Aki (Battery):</strong> GS Astra NS60L, Amaron Hi-Life 55B24L</div><div class="rek-item"><strong>Coolant:</strong> Mitsubishi SLLC Blue, Aisin SLLC Blue, Zerex Asian Blue</div>'
  },
  {
    merek: 'MITSUBISHI',
    model: 'Mirage 1.2 CVT',
    tahun: '2012–2018',
    kategori: 'City Car',
    bahan_bakar: 'Bensin',
    kode_mesin: '3A92 1.2L 3-Silinder DOHC 12V MIVEC (77.5 PS / 100 Nm)',
    kapasitas_cc: '1193 cc',
    tipe_transmisi: 'CVT',
    detail_transmisi: 'INVECS-III CVT (FWD)',
    viskositas_oli: '0W-20 / 5W-30 Full Synthetic',
    standar_oli: 'API SN / SP, ILSAC GF-5 / GF-6A',
    kapasitas_oli: '3.0 L (dengan filter)',
    oli_transmisi: 'Mitsubishi Genuine CVTF-J4 (± 3.2 L kuras / ± 6.5 L total)',
    tipe_coolant: COOLANT_MITSU_BLUE,
    kapasitas_coolant: '± 4.2 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum (ABS + EBD)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '175/55 R15 (Exceed/GLS) / 165/65 R14 (GLX)',
    merek_ban_oem: 'Bridgestone Potenza / Dunlop',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 32 PSI',
    tipe_aki: 'NS40ZL / 34B19L (35Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 0W-20/5W-30, Mobil Super 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Mitsubishi CVTF-J4, Idemitsu CVTF Type N3</div><div class="rek-item"><strong>Coolant:</strong> Mitsubishi SLLC Blue, Aisin SLLC Blue</div>'
  },
  {
    merek: 'MITSUBISHI',
    model: 'Kuda Bensin (1.6 / 2.0 MPI)',
    tahun: '1999–2005',
    kategori: 'MPV',
    bahan_bakar: 'Bensin',
    kode_mesin: '4G18 1.6L SOHC 16V Karburator (90 PS) / 4G63 2.0L SOHC 16V MPI (114 PS)',
    kapasitas_cc: '1584 cc / 1997 cc',
    tipe_transmisi: 'Manual',
    detail_transmisi: '5-speed Manual / 4-speed Automatic (Grandia 2.0 MPI, RWD)',
    viskositas_oli: '10W-40 / 15W-40 Synthetic / Mineral',
    standar_oli: 'API SJ / SL / SN',
    kapasitas_oli: '3.8 L (1.6) / 4.3 L (2.0 MPI)',
    oli_transmisi: 'MT: SAE 75W-90 / 80W-90 GL-4 (± 2.2 L) / AT: Mitsubishi ATF SP-III',
    tipe_coolant: COOLANT_MITSU_GREEN,
    kapasitas_coolant: '± 6.0 – 6.5 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'ATF Dexron II / III',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '195/70 R14 / 195/65 R15',
    merek_ban_oem: 'Bridgestone / Dunlop',
    tekanan_ban: 'Depan: 30 PSI, Belakang: 33 PSI',
    tipe_aki: 'NS60 / N50Z (45Ah–60Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX7 10W-40, Pertamina Prima XP 10W-40</div><div class="rek-item"><strong>Coolant:</strong> Mitsubishi LLC Green / SLLC Blue, Prestone Ready-to-Use</div>'
  },
  {
    merek: 'MITSUBISHI',
    model: 'Grandis 2.4 MIVEC',
    tahun: '2005–2010',
    kategori: 'MPV Premium',
    bahan_bakar: 'Bensin',
    kode_mesin: '4G69 2.4L 4-Silinder SOHC 16V MIVEC (165 PS / 217 Nm)',
    kapasitas_cc: '2378 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '4-speed INVECS-II Automatic + Sport Mode (FWD)',
    viskositas_oli: '5W-30 / 10W-40 Full Synthetic',
    standar_oli: 'API SN / SP',
    kapasitas_oli: '4.3 L (dengan filter)',
    oli_transmisi: 'Mitsubishi Genuine DiaQueen ATF SP-III (± 7.8 L total)',
    tipe_coolant: COOLANT_MITSU_GREEN,
    kapasitas_coolant: '± 7.0 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'Mitsubishi PSF / ATF Dexron III',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + EBD)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '215/60 R16 / 215/55 R17',
    merek_ban_oem: 'Yokohama / Bridgestone',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: '55D23L / 75D23L (60Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX8 5W-30, Mobil Super 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Mitsubishi ATF SP-III, Aisin AFW+</div><div class="rek-item"><strong>Coolant:</strong> Mitsubishi LLC Green / SLLC Blue</div>'
  },
  {
    merek: 'MITSUBISHI',
    model: 'Maven 1.5',
    tahun: '2005–2009',
    kategori: 'MPV',
    bahan_bakar: 'Bensin',
    kode_mesin: '4G15 1.5L 4-Silinder SOHC 12V MPI (88 PS / 114 Nm)',
    kapasitas_cc: '1468 cc',
    tipe_transmisi: 'Manual',
    detail_transmisi: '5-speed Manual (RWD — Platform Suzuki APV)',
    viskositas_oli: '10W-40 / 5W-30 Synthetic',
    standar_oli: 'API SL / SN',
    kapasitas_oli: '3.8 L (dengan filter)',
    oli_transmisi: 'Manual: SAE 75W-90 / 80W-90 API GL-4 (± 1.5 L)',
    tipe_coolant: COOLANT_MITSU_GREEN,
    kapasitas_coolant: '± 5.5 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'ATF Dexron III',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '185/80 R14 / 195/65 R15',
    merek_ban_oem: 'Dunlop / Bridgestone',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 35 PSI',
    tipe_aki: 'NS40Z / NS60 (35Ah–45Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX7 10W-40, Pertamina Prima XP 10W-40</div><div class="rek-item"><strong>Coolant:</strong> Mitsubishi LLC Green / Prestone Ready-to-Use</div>'
  }
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Perbaiki Galant Hiu (6805), Galant VR (6806), Galant (6804), Eterna (6821)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Galant ST / V6 (Hiu / EA5A)',
         tahun = '1998–2005',
         kode_mesin = '6A13 2.5L V6 24-Valve SOHC (163 PS / 223 Nm)',
         kapasitas_cc = '2498 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '4-speed INVECS-II Tiptronic AT / 5-speed Manual (FWD)',
         viskositas_oli = '5W-30 / 10W-40 Synthetic',
         kapasitas_oli = '4.3 L (dengan filter)',
         oli_transmisi = 'AT: Mitsubishi ATF SP-III (± 7.8 L) / MT: SAE 75W-90 GL-4',
         tipe_coolant = $1,
         kapasitas_coolant = '± 7.0 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'Mitsubishi PSF / ATF Dexron III',
         updated_at = NOW()
       WHERE id = 6805`,
      [COOLANT_MITSU_GREEN]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Galant VR / V6 (Lele / E54A-E55A)',
         tahun = '1993–1997',
         kode_mesin = '4G63 2.0L 4-Silinder (VR) / 6A12 2.0L V6 24V (V6 — 150 PS)',
         kapasitas_cc = '1997 cc / 1998 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual / 4-speed Automatic (FWD)',
         viskositas_oli = '10W-40 / 5W-30 Synthetic',
         kapasitas_oli = '4.3 L (dengan filter)',
         oli_transmisi = 'MT: SAE 75W-90 GL-4 (± 2.2 L) / AT: Mitsubishi ATF SP-III',
         tipe_coolant = $1,
         kapasitas_coolant = '± 6.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         updated_at = NOW()
       WHERE id = 6806`,
      [COOLANT_MITSU_GREEN]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Galant Sigma / II (A161 / E15A)',
         tahun = '1980–1989',
         kode_mesin = '4G32 1.6L / 4G63 2.0L 4-Silinder SOHC',
         kapasitas_cc = '1597 cc / 1997 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual',
         viskositas_oli = '15W-40 / 20W-50',
         kapasitas_oli = '4.0 L',
         tipe_coolant = $1,
         kapasitas_coolant = '± 6.0 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         updated_at = NOW()
       WHERE id = 6804`,
      [COOLANT_MITSU_GREEN]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Eterna (E33A — SOHC / DOHC GTi)',
         tahun = '1989–1993',
         kode_mesin = '4G63 2.0L 4-Silinder SOHC / DOHC 16V (145 PS GTi)',
         kapasitas_cc = '1997 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (FWD)',
         viskositas_oli = '10W-40 / 15W-40',
         kapasitas_oli = '4.3 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 75W-90 GL-4 (± 2.2 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 6.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         updated_at = NOW()
       WHERE id = 6821`,
      [COOLANT_MITSU_GREEN]
    );

    // 2. Perbaiki Lancer Cedia (6807) & Lancer Dan Gan (6809)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Lancer Cedia (CS3A / CS5A)',
         tahun = '2002–2010',
         kode_mesin = '4G18 1.6L SOHC 16V (105 PS) / 4G93 1.8L (120 PS)',
         kapasitas_cc = '1584 cc / 1834 cc',
         tipe_transmisi = 'CVT',
         detail_transmisi = 'INVECS-III CVT (6-speed Sport Mode) / 5-speed Manual',
         viskositas_oli = '5W-30 / 10W-40 Synthetic',
         kapasitas_oli = '3.5 – 3.8 L',
         oli_transmisi = 'CVT: Mitsubishi DiaQueen ATF SP-III / CVTF-J1 (± 7.2 L) / MT: 75W-90 GL-4',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'Mitsubishi PSF / ATF Dexron III',
         updated_at = NOW()
       WHERE id = 6807`,
      [COOLANT_MITSU_GREEN]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Lancer Dan Gan (C62A / C68A)',
         tahun = '1988–1992',
         kode_mesin = '4G15 1.5L SOHC / 4G61 1.6L DOHC / 4G67 1.8L DOHC GTi',
         kapasitas_cc = '1468 cc / 1595 cc / 1836 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed Manual (FWD)',
         viskositas_oli = '10W-40 / 15W-40',
         kapasitas_oli = '3.8 – 4.2 L',
         oli_transmisi = 'Manual: SAE 75W-90 GL-4 (± 2.0 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 5.2 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron II / III',
         updated_at = NOW()
       WHERE id = 6809`,
      [COOLANT_MITSU_GREEN]
    );

    // 3. Perbaiki Pajero Full-Size (Non-Sport, 6824)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Pajero Full-Size (V80 / V90 — Non-Sport)',
         tahun = '2007–2021',
         kategori = 'SUV Off-road',
         kode_mesin = '6G75 3.8L V6 MIVEC (250 PS) / 4M41 3.2L DI-D Turbo Diesel (200 PS)',
         kapasitas_cc = '3828 cc / 3200 cc',
         tipe_transmisi = 'AT',
         detail_transmisi = '5-speed INVECS-II Automatic (Super Select 4WD-II)',
         viskositas_oli = '5W-30 / 5W-40 Full Synthetic',
         kapasitas_oli = '4.9 L (V6) / 9.3 L (3.2 Diesel)',
         oli_transmisi = 'Mitsubishi Genuine ATF SP-III / PA (± 9.5 L total)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 10.5 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'Mitsubishi PSF / ATF Dexron III',
         ukuran_ban = '265/65 R17 / 265/60 R18',
         tipe_aki = '80D26L / 95D31L (70Ah–80Ah)',
         updated_at = NOW()
       WHERE id = 6824`,
      [COOLANT_MITSU_BLUE]
    );

    // 4. Perbaiki Delica (6237) -> Delica D:5 Indonesia (2014–2018, 4J11 2.0L NA)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Delica D:5 (2.0 MIVEC)',
         tahun = '2014–2018',
         kode_mesin = '4J11 2.0L 4-Silinder SOHC 16V MIVEC (150 PS / 191 Nm)',
         kapasitas_cc = '1998 cc',
         tipe_transmisi = 'CVT',
         detail_transmisi = 'INVECS-III 6-Speed CVT + Paddle Shift (FWD)',
         oli_transmisi = 'Mitsubishi Genuine CVTF-J4 (± 4.5 L kuras / ± 7.5 L total)',
         updated_at = NOW()
       WHERE id = 6237`
    );

    // 5. Perbaiki Canter Euro 4 (6826) & Fuso FM 517 HL (6832)
    await client.query(
      `UPDATE kendaraan SET
         model = 'Canter Euro 4 (FE 71 / FE 74 / FE 84)',
         tahun = '2022–sekarang',
         kategori = 'Pickup',
         kode_mesin = '4V21-2AT 3.9L 4-Silinder Common-Rail Turbo Intercooler Euro 4 (108–150 PS)',
         kapasitas_cc = '3907 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '5-speed / 6-speed Heavy-Duty Manual (RWD)',
         viskositas_oli = '15W-40 / 10W-40 Heavy-Duty Diesel (API CI-4 / CK-4)',
         standar_oli = 'API CI-4 / CJ-4 / CK-4 / JASO DH-2',
         kapasitas_oli = '8.5 – 9.5 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 3.8 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 13.0 – 15.0 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron III',
         ukuran_ban = '7.50-16-14PR',
         tipe_aki = '2x N70 / N70Z (24V System)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6826`,
      [COOLANT_MITSU_BLUE, ICE_TRAKSI]
    );

    await client.query(
      `UPDATE kendaraan SET
         model = 'Fuso Fighter / FM 517 HL',
         tahun = '2005–sekarang',
         kategori = 'Pickup',
         kode_mesin = '6D16-3AT2 (220 PS) / 6M60-DAT 7.5L 6-Silinder Common-Rail Turbo Diesel Euro 4 (240–270 PS)',
         kapasitas_cc = '7545 cc',
         tipe_transmisi = 'Manual',
         detail_transmisi = '6-speed Heavy-Duty Manual (RWD)',
         viskositas_oli = '15W-40 Heavy-Duty Diesel (API CI-4 / CK-4)',
         standar_oli = 'API CI-4 / CJ-4 / CK-4 / JASO DH-2',
         kapasitas_oli = '14.5 – 16.0 L (dengan filter)',
         oli_transmisi = 'Manual: SAE 80W-90 API GL-4 (± 6.5 L)',
         tipe_coolant = $1,
         kapasitas_coolant = '± 20.0 – 24.0 L',
         tipe_power_steering = 'Hidrolik',
         fluida_power_steering = 'ATF Dexron III',
         ukuran_ban = '10.00-20-16PR',
         tipe_aki = '2x N100 / N120 (24V System)',
         baterai_traksi = $2,
         updated_at = NOW()
       WHERE id = 6832`,
      [COOLANT_MITSU_BLUE, ICE_TRAKSI]
    );

    // 6. Hapus 4 duplikat aman Mitsubishi (cek differential dulu)
    const toDelete = [
      6608, // Destinator 1.5 CVT (duplikat 6376)
      6609, // X Force 1.5 CVT (duplikat 6353)
      6828, // Colt L300 (duplikat 6233 L300 4D56)
      6232  // Outlander Sport / Outlander PX (duplikat 6823/6606/6607)
    ];
    const diffCheck = await client.query(
      'SELECT kendaraan_id, COUNT(*)::int AS cnt FROM kendaraan_differential WHERE kendaraan_id = ANY($1::int[]) GROUP BY kendaraan_id',
      [toDelete]
    );
    if (diffCheck.rows.length > 0) {
      throw new Error('Abort: ada differential pada ID yang akan dihapus: ' + JSON.stringify(diffCheck.rows));
    }
    const delRes = await client.query('DELETE FROM kendaraan WHERE id = ANY($1::int[]) RETURNING id, model', [toDelete]);
    console.log(`Dihapus ${delRes.rowCount} duplikat Mitsubishi.`);

    // 7. Insert 7 model/varian Mitsubishi Indonesia yang belum ada
    let inserted = 0;
    for (const v of NEW_MITSU_MODELS) {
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

    const totalMitsu = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'mitsubishi'");
    const unverified = await client.query("SELECT COUNT(*)::int AS cnt FROM kendaraan WHERE merek ILIKE 'mitsubishi' AND (kode_mesin ILIKE '%Belum terverifikasi%' OR tipe_transmisi ILIKE '%Belum terverifikasi%')");

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model Mitsubishi baru, 10 data diperbaiki, ${delRes.rowCount} duplikat dihapus.`);
    console.log(`📦 Total data MITSUBISHI sekarang: ${totalMitsu.rows[0].cnt} | Belum terverifikasi: ${unverified.rows[0].cnt}`);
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
