'use strict';
require('dotenv').config();
const pool = require('../db');

const COOLANT_DEXCOOL  = 'GM Dex-Cool (GMW 3420) — Oranye (OAT, Bebas Silikat & Fosfat, Campuran 50/50)';
const COOLANT_FORD_YEL = 'Ford Motorcraft Yellow (VC-13-G / WSS-M97B57-A1) — Kuning (P-OAT, Kompatibel dengan Dex-Cool)';
const COOLANT_FORD_ORG = 'Ford Motorcraft Orange (WSS-M97B44-D / Dex-Cool OAT) — Oranye';
const COOLANT_MOPAR_OAT = 'Mopar OAT 10-Year Coolant (MS.90032) — Ungu (OAT)';
const COOLANT_MOPAR_HOAT = 'Mopar HOAT 5-Year Coolant (MS-9769 / G05) — Oranye / Kuning (HOAT)';
const COOLANT_TESLA    = 'Tesla / Zerex G48 Blue (HOAT, 50/50 Ethylene Glycol) — Sirkuit Baterai HV, Inverter & Drive Unit';
const ICE_TRAKSI       = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';

const NEW_US_MODELS = [
  // ── TESLA ─────────────────────────────────────────────────────────────────
  {
    merek: 'TESLA',
    model: 'Model 3 (RWD / Long Range / Highland)',
    tahun: '2019–sekarang',
    kategori: 'Sedan',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'PMSM RWD 208 kW / Dual Motor AWD 366–460 kW (Performance)',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear (EV, Regenerative Braking)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Tesla Drive Unit Oil (ATF-9 / Dexron VI Spec, ± 2.2 L per Drive Unit)',
    tipe_coolant: COOLANT_TESLA,
    kapasitas_coolant: '± 10.5 – 12.0 L (Octovalve Heat Pump Thermal Management)',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + One-Pedal Regenerative Braking',
    minyak_rem: 'DOT 3 / DOT 4 (Low Viscosity)',
    ukuran_ban: '235/45 R18 (Aero) / 235/40 R19 (Sport) / 235/35 R20 (Performance)',
    merek_ban_oem: 'Michelin Pilot Sport 4 / Hankook iON evo',
    tekanan_ban: 'Depan: 42 PSI, Belakang: 42 PSI',
    tipe_aki: '12V Lead-Acid 85B24LS (2019–2021) / 16V Lithium-ion Low Voltage (2022+)',
    merek_aki_oem: 'Hankook / Tesla 16V Li-ion',
    baterai_traksi: 'LFP (CATL) 60.0 kWh (RWD) / NMC (LG/Panasonic) 75.0 – 82.0 kWh (LR & Performance) — 400V, Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Zerex G48 Blue 50/50, Glysantin G48</div>'
  },
  {
    merek: 'TESLA',
    model: 'Model Y (RWD / Long Range / Juniper)',
    tahun: '2021–sekarang',
    kategori: 'SUV',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'PMSM RWD 220 kW / Dual Motor AWD 378–393 kW',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear (EV, Regenerative Braking)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Tesla Drive Unit Oil (ATF-9 / Dexron VI Spec, ± 2.2 L per Drive Unit)',
    tipe_coolant: COOLANT_TESLA,
    kapasitas_coolant: '± 11.0 – 12.5 L (Octovalve Heat Pump)',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + One-Pedal Regenerative Braking',
    minyak_rem: 'DOT 3 / DOT 4 (Low Viscosity)',
    ukuran_ban: '255/45 R19 (Gemini) / 255/40 R20 (Induction) / 255/35 R21 & 275/35 R21 (Perf)',
    merek_ban_oem: 'Hankook Ventus S1 evo3 EV / Michelin Pilot Sport EV',
    tekanan_ban: 'Depan: 42 PSI, Belakang: 42 PSI',
    tipe_aki: '16V Lithium-ion Low Voltage (2022+) / 12V 85B24LS (2021)',
    merek_aki_oem: 'Tesla 16V Li-ion',
    baterai_traksi: 'LFP (CATL/BYD) 60.0 kWh (RWD) / NMC 75.0 – 81.0 kWh (LR & Perf) — 400V, Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Zerex G48 Blue 50/50, Glysantin G48</div>'
  },
  {
    merek: 'TESLA',
    model: 'Model X (Long Range / Plaid)',
    tahun: '2019–sekarang',
    kategori: 'SUV Premium 7-seat',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'Dual Motor AWD 500 kW (LR) / Tri-Motor AWD 760 kW (Plaid — 1.020 HP)',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear AWD (EV)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Tesla Drive Unit Oil (ATF-9 Spec)',
    tipe_coolant: COOLANT_TESLA,
    kapasitas_coolant: '± 14.0 – 16.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + Regenerative Braking',
    minyak_rem: 'DOT 4 (Low Viscosity)',
    ukuran_ban: '265/45 R20 (Depan) / 275/45 R20 (Belakang)',
    merek_ban_oem: 'Continental / Michelin',
    tekanan_ban: 'Depan: 42 PSI, Belakang: 42 PSI',
    tipe_aki: '16V Lithium-ion Low Voltage (2021+)',
    merek_aki_oem: 'Tesla 16V Li-ion',
    baterai_traksi: 'Lithium-ion (NCA Panasonic) 100.0 kWh — 400V, Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Zerex G48 Blue 50/50</div>'
  },
  {
    merek: 'TESLA',
    model: 'Model S (Long Range / Plaid)',
    tahun: '2019–sekarang',
    kategori: 'Sedan Premium',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'Dual Motor AWD 500 kW (LR) / Tri-Motor AWD 760 kW (Plaid — 1.020 HP)',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear AWD (EV)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Tesla Drive Unit Oil (ATF-9 Spec)',
    tipe_coolant: COOLANT_TESLA,
    kapasitas_coolant: '± 13.5 – 15.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + Regenerative Braking',
    minyak_rem: 'DOT 4 (Low Viscosity)',
    ukuran_ban: '255/45 R19 (Depan) / 285/40 R19 (Belakang)',
    merek_ban_oem: 'Michelin Pilot Sport 4S / Pirelli',
    tekanan_ban: 'Depan: 42 PSI, Belakang: 42 PSI',
    tipe_aki: '16V Lithium-ion Low Voltage (2021+)',
    merek_aki_oem: 'Tesla 16V Li-ion',
    baterai_traksi: 'Lithium-ion (NCA Panasonic) 100.0 kWh — 400V, Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul RBF 600 (Plaid)</div><div class="rek-item"><strong>Coolant:</strong> Zerex G48 Blue 50/50</div>'
  },
  {
    merek: 'TESLA',
    model: 'Cybertruck (AWD / Cyberbeast)',
    tahun: '2024–sekarang',
    kategori: 'Pickup Double/Single Cabin',
    bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'Dual Motor AWD 447 kW (600 HP) / Tri-Motor Cyberbeast 630 kW (845 HP)',
    kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT',
    detail_transmisi: 'Single-Speed Reduction Gear AWD + Locking Differentials (Steer-by-Wire)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)',
    standar_oli: 'N/A (BEV)',
    kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Tesla Drive Unit Oil (ATF-9 Spec)',
    tipe_coolant: COOLANT_TESLA,
    kapasitas_coolant: '± 15.0 – 17.0 L',
    tipe_power_steering: 'Elektrik (48V Steer-by-Wire + 4-Wheel Steering)',
    fluida_power_steering: 'Tidak menggunakan fluida (Steer-by-Wire)',
    tipe_sistem_rem: 'Depan & Belakang: Heavy-Duty Ventilated Disc + Regenerative',
    minyak_rem: 'DOT 4 (Low Viscosity)',
    ukuran_ban: '285/65 R20 (35-inch All-Terrain)',
    merek_ban_oem: 'Goodyear Wrangler Territory RT / Pirelli Scorpion ATR',
    tekanan_ban: 'Depan: 50 PSI, Belakang: 50 PSI',
    tipe_aki: '48V Low-Voltage Lithium-ion Architecture',
    merek_aki_oem: 'Tesla 48V Li-ion',
    baterai_traksi: 'Lithium-ion (4680 Structural Pack) 123.0 kWh — Arsitektur 800V, Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Zerex G48 Blue 50/50</div>'
  },

  // ── DODGE ─────────────────────────────────────────────────────────────────
  {
    merek: 'DODGE',
    model: 'Journey 2.4 (SXT / Platinum)',
    tahun: '2011–2016',
    kategori: 'SUV 7-seat',
    bahan_bakar: 'Bensin',
    kode_mesin: 'ED3 / 2.4L World Engine 4-Silinder DOHC 16V Dual VVT (173 HP / 225 Nm)',
    kapasitas_cc: '2360 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '4-speed / 6-speed Automatic (FWD)',
    viskositas_oli: '5W-20 / 5W-30 Full Synthetic',
    standar_oli: 'Chrysler MS-6395 / API SN-SP / ILSAC GF-6A',
    kapasitas_oli: '4.3 L (dengan filter)',
    oli_transmisi: 'Mopar ATF+4 (± 8.5 L total)',
    tipe_coolant: COOLANT_MOPAR_OAT,
    kapasitas_coolant: '± 7.8 L',
    tipe_power_steering: 'Hidrolik / Elektro-Hidrolik',
    fluida_power_steering: 'Mopar ATF+4 (MS-9602)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc (ABS + ESC)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '225/55 R19 / 225/65 R17',
    merek_ban_oem: 'Kumho / Yokohama',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 36 PSI',
    tipe_aki: 'BCI Group 86 / DIN 60 AGM (di dalam fender depan kiri)',
    merek_aki_oem: 'Mopar / Varta',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mobil 1 5W-30, Shell Helix Ultra 5W-30, Pennzoil Platinum 5W-20/5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Mopar ATF+4, Valvoline ATF+4</div><div class="rek-item"><strong>Coolant:</strong> Mopar OAT Purple (MS.90032), Zerex OAT</div>'
  },
  {
    merek: 'DODGE',
    model: 'Challenger / Charger (3.6 V6 / 5.7 & 6.2 HEMI V8)',
    tahun: '2015–2023',
    kategori: 'Sedan',
    bahan_bakar: 'Bensin',
    kode_mesin: 'Pentastar 3.6L V6 / 5.7L & 6.4L HEMI V8 / 6.2L Supercharged Hellcat V8',
    kapasitas_cc: '3604 cc / 5654 cc / 6166 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '8-speed TorqueFlite Automatic (ZF 8HP) / 6-speed Tremec MT (RWD)',
    viskositas_oli: '5W-20 (3.6/5.7) / 0W-40 Full Synthetic (6.4/6.2 Hellcat — MS-12633)',
    standar_oli: 'Chrysler MS-6395 / MS-12633 (SRT)',
    kapasitas_oli: '5.7 L (3.6) / 6.6 L (HEMI V8)',
    oli_transmisi: 'ZF Lifeguard 8 / Mopar 8 & 9 Speed ATF (± 8.5 L)',
    tipe_coolant: COOLANT_MOPAR_OAT,
    kapasitas_coolant: '± 10.0 – 14.0 L',
    tipe_power_steering: 'Elektrik (EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc (Brembo 4/6-Piston pada SRT/Scat Pack)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '245/45 R20 / 275/40 R20 / 305/35 R20 (Widebody)',
    merek_ban_oem: 'Pirelli P-Zero / Goodyear Eagle',
    tekanan_ban: 'Depan: 32–35 PSI, Belakang: 32–35 PSI',
    tipe_aki: 'LN4 / H7 AGM (80Ah — di bagasi)',
    merek_aki_oem: 'Mopar / Varta AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Pennzoil Ultra Platinum 0W-40 (SRT) / 5W-20, Mobil 1 0W-40 / 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> ZF Lifeguard 8, Liqui Moly Top Tec ATF 1800</div><div class="rek-item"><strong>Coolant:</strong> Mopar OAT Purple (MS.90032)</div>'
  },

  // ── FORD ──────────────────────────────────────────────────────────────────
  {
    merek: 'FORD',
    model: 'Mustang (2.3 EcoBoost / 5.0 GT V8)',
    tahun: '2015–sekarang',
    kategori: 'Coupe',
    bahan_bakar: 'Bensin',
    kode_mesin: '2.3L EcoBoost Turbo (315 HP) / 5.0L Coyote V8 DOHC (460–486 HP)',
    kapasitas_cc: '2261 cc / 5038 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '10-speed SelectShift Automatic / 6-speed Manual (RWD)',
    viskositas_oli: '5W-30 Full Synthetic (WSS-M2C961-A1)',
    standar_oli: 'Ford WSS-M2C961-A1 / API SP / ILSAC GF-6A',
    kapasitas_oli: '5.7 L (2.3 EcoBoost) / 9.5 L (5.0 V8)',
    oli_transmisi: '10AT: Ford Motorcraft Mercon ULV (± 12.0 L) / 6MT: Motorcraft Dual Clutch/MTF',
    tipe_coolant: COOLANT_FORD_YEL,
    kapasitas_coolant: '± 9.5 L (2.3) / ± 12.5 L (5.0 V8)',
    tipe_power_steering: 'Elektrik (EPAS / EPS)',
    fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc (Brembo 6-Piston pada GT Performance)',
    minyak_rem: 'DOT 4 (Low Viscosity)',
    ukuran_ban: '255/40 R19 (Depan) / 275/40 R19 (Belakang — GT)',
    merek_ban_oem: 'Pirelli P-Zero / Michelin Pilot Sport 4S',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 32 PSI',
    tipe_aki: 'BCI Group 96R / DIN 60 (60Ah)',
    merek_aki_oem: 'Motorcraft / Varta',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Motorcraft Full Synthetic 5W-30, Mobil 1 5W-30, Shell Helix Ultra 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> Motorcraft Mercon ULV, Valvoline ULV ATF</div><div class="rek-item"><strong>Coolant:</strong> Ford Motorcraft Yellow (VC-13-G)</div>'
  },
  {
    merek: 'FORD',
    model: 'Ford Laser / Lynx (1.3 / 1.5 / 1.8)',
    tahun: '1985–2002',
    kategori: 'Sedan',
    bahan_bakar: 'Bensin',
    kode_mesin: 'E3 1.3L / B5 1.5L / BP 1.8L DOHC (Basis Mazda 323)',
    kapasitas_cc: '1296 cc / 1498 cc / 1839 cc',
    tipe_transmisi: 'Manual',
    detail_transmisi: '5-speed Manual / 4-speed Automatic (FWD)',
    viskositas_oli: '10W-40 / 15W-40 / 20W-50',
    standar_oli: 'API SJ / SL / SN',
    kapasitas_oli: '3.5 – 3.8 L (dengan filter)',
    oli_transmisi: 'MT: SAE 75W-90 / 80W-90 GL-4 (± 2.7 L) / AT: ATF Dexron II/III',
    tipe_coolant: COOLANT_FORD_ORG,
    kapasitas_coolant: '± 5.5 L',
    tipe_power_steering: 'Hidrolik',
    fluida_power_steering: 'ATF Dexron II / III',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Drum / Disc (1.8)',
    minyak_rem: 'DOT 3 / DOT 4',
    ukuran_ban: '175/70 R13 / 185/65 R14',
    merek_ban_oem: 'Bridgestone / Dunlop',
    tekanan_ban: 'Depan: 30 PSI, Belakang: 30 PSI',
    tipe_aki: 'NS60L / 46B24L (45Ah)',
    merek_aki_oem: 'GS Astra / Yuasa',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix HX7 10W-40, Pertamina Prima XP 10W-40</div><div class="rek-item"><strong>Coolant:</strong> Prestone Ready-to-Use, Zerex OAT</div>'
  },

  // ── CHEVROLET ─────────────────────────────────────────────────────────────
  {
    merek: 'CHEVROLET',
    model: 'Captiva 2.4 Bensin',
    tahun: '2007–2018',
    kategori: 'SUV 7-seat',
    bahan_bakar: 'Bensin',
    kode_mesin: 'Z24SED 2.4L (2007–2011) / LE5 2.4L Ecotec DOHC Dual VVT (2011–2018, 167 PS)',
    kapasitas_cc: '2405 cc / 2384 cc',
    tipe_transmisi: 'AT',
    detail_transmisi: '5-speed AT (Gen 1) / 6-speed GM 6T45 Tiptronic AT (Facelift, FWD)',
    viskositas_oli: '5W-30 Full Synthetic (GM dexos1)',
    standar_oli: 'GM dexos1 Gen 2/3 / API SP / ILSAC GF-6A',
    kapasitas_oli: '4.7 L (dengan filter)',
    oli_transmisi: '6AT: GM Dexron VI (± 8.0 L total) / 5AT: Aisin AW-1 / T-IV',
    tipe_coolant: COOLANT_DEXCOOL,
    kapasitas_coolant: '± 7.8 L',
    tipe_power_steering: 'Hidrolik / Elektro-Hidrolik',
    fluida_power_steering: 'ATF Dexron VI / GM PSF',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc (ABS + EBD + ESP)',
    minyak_rem: 'DOT 4',
    ukuran_ban: '235/60 R17 / 235/55 R18',
    merek_ban_oem: 'Hankook / Kumho / Bridgestone',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI',
    tipe_aki: 'DIN 66 / LN3 (65Ah–70Ah)',
    merek_aki_oem: 'Delkor / ACDelco',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> ACDelco dexos1 5W-30, Mobil 1 5W-30, Shell Helix Ultra 5W-30</div><div class="rek-item"><strong>Transmisi:</strong> ACDelco Dexron VI, Motul ATF VI</div><div class="rek-item"><strong>Coolant:</strong> ACDelco Dex-Cool Orange, Prestone Dex-Cool</div>'
  }
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // ── CHEVROLET: 10 entri Belum terverifikasi ─────────────────────────────
    await client.query(`UPDATE kendaraan SET tahun='2004–2015', kategori='Hatchback', kode_mesin='F14D3 1.4L (T200/T250) / F14D4 1.4L Ecotec (T300, 100 PS)', kapasitas_cc='1399 cc', tipe_transmisi='AT', detail_transmisi='6-speed AT (T300) / 4AT & 5MT (T200)', viskositas_oli='5W-30 Full Synthetic (dexos1)', standar_oli='GM dexos1 / API SN-SP', kapasitas_oli='4.0 L', oli_transmisi='6AT: Dexron VI / MT: 75W-85 GL-4', tipe_coolant=$1, kapasitas_coolant='± 5.5 L', tipe_power_steering='Hidrolik (T200) / EPS (T300)', fluida_power_steering='Dexron III / EPS', ukuran_ban='195/65 R15', tipe_aki='DIN 55 / LN2', baterai_traksi=$2, updated_at=NOW() WHERE id=6968`, [COOLANT_DEXCOOL, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET model='Blazer (SOHC / DOHC Montera)', tahun='1996–2005', kategori='SUV', kode_mesin='C22NE 2.2L SOHC (110 PS) / X22XE 2.2L DOHC (138 PS)', kapasitas_cc='2198 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual (RWD)', viskositas_oli='10W-40 / 15W-40 Synthetic', standar_oli='API SJ / SL / SN', kapasitas_oli='4.5 L', oli_transmisi='Manual: SAE 75W-90 / 80W-90 GL-4 (± 2.0 L)', tipe_coolant=$1, kapasitas_coolant='± 8.0 L', tipe_power_steering='Hidrolik', fluida_power_steering='ATF Dexron III', ukuran_ban='235/70 R15', tipe_aki='DIN 66 / N70Z (65Ah–70Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=6972`, [COOLANT_DEXCOOL, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2003–2007', kategori='Sedan/Hatchback', kode_mesin='F14S3 1.4L SOHC (83 PS) / F14D3 1.4L DOHC (94 PS)', kapasitas_cc='1399 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual / 4-speed Automatic (FWD)', viskositas_oli='5W-30 / 10W-40 Synthetic', standar_oli='API SL / SN', kapasitas_oli='3.8 L', oli_transmisi='MT: 75W-85 GL-4 / AT: Aisin T-IV / Dexron III', tipe_coolant=$1, kapasitas_coolant='± 5.2 L', tipe_power_steering='Hidrolik', fluida_power_steering='ATF Dexron III', ukuran_ban='185/60 R14', tipe_aki='DIN 55 / NS60L', baterai_traksi=$2, updated_at=NOW() WHERE id=6969`, [COOLANT_DEXCOOL, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET model='LUV (KB26 / KBD26)', tahun='1980–1995', kategori='Pickup', kode_mesin='Isuzu C190 2.0L / C223 2.2L 4-Silinder OHV Diesel', kapasitas_cc='1951 cc / 2238 cc', tipe_transmisi='Manual', detail_transmisi='4-speed / 5-speed Manual (RWD / 4WD)', viskositas_oli='15W-40 / 20W-50 Diesel', standar_oli='API CD / CF-4', kapasitas_oli='5.0 L', oli_transmisi='Manual: SAE 80W-90 GL-4 (± 2.0 L)', tipe_coolant=$1, kapasitas_coolant='± 7.5 L', tipe_power_steering='Manual / Hidrolik', fluida_power_steering='ATF Dexron II/III', ukuran_ban='195 R14', tipe_aki='N70 (70Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=6983`, [COOLANT_DEXCOOL, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2004–2010', kategori='Sedan', kode_mesin='F16D3 1.6L 4-Silinder DOHC 16V (109 PS) / T18SED 1.8L', kapasitas_cc='1598 cc / 1799 cc', tipe_transmisi='AT', detail_transmisi='4-speed Automatic / 5-speed Manual (FWD)', viskositas_oli='5W-30 / 10W-40 Synthetic', standar_oli='API SL / SN', kapasitas_oli='3.8 L', oli_transmisi='AT: ZF 4HP16 (Esso LT 71141 / Dexron III) / MT: 75W-85 GL-4', tipe_coolant=$1, kapasitas_coolant='± 6.0 L', tipe_power_steering='Hidrolik', fluida_power_steering='ATF Dexron III', ukuran_ban='195/55 R15', tipe_aki='DIN 55 / LN2', baterai_traksi=$2, updated_at=NOW() WHERE id=6970`, [COOLANT_DEXCOOL, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2012–2016', kategori='MPV', kode_mesin='Z20D1 2.0L 4-Silinder DOHC VCDi Common-Rail Turbo Diesel (163 PS)', kapasitas_cc='1998 cc', tipe_transmisi='AT', detail_transmisi='6-speed GM 6T45 Automatic (FWD)', viskositas_oli='5W-30 Low-SAPS (GM dexos2 / ACEA C3)', standar_oli='GM dexos2 / ACEA C3', kapasitas_oli='5.6 L', oli_transmisi='GM Dexron VI (± 8.0 L total)', tipe_coolant=$1, kapasitas_coolant='± 7.5 L', tipe_power_steering='Elektrik (EPS)', fluida_power_steering='Tidak menggunakan fluida (EPS)', ukuran_ban='225/50 R17', tipe_aki='DIN 74 / LN3 (74Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=6977`, [COOLANT_DEXCOOL, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2003–2020', kategori='City Car', kode_mesin='B10S1 0.8L (M150) / B12D1 1.2L (M300) / LV7 1.4L Ecotec (M400, 98 PS)', kapasitas_cc='995 cc / 1206 cc / 1399 cc', tipe_transmisi='CVT', detail_transmisi='CVT (M400 2017–2020) / 5-speed MT (M150/M300)', viskositas_oli='0W-20 / 5W-30 Full Synthetic (dexos1)', standar_oli='GM dexos1 / API SN-SP', kapasitas_oli='3.75 L (1.2/1.4)', oli_transmisi='CVT: GM HP-CVT Fluid / MT: SAE 75W-85 GL-4', tipe_coolant=$1, kapasitas_coolant='± 4.5 L', tipe_power_steering='Elektrik (EPS — M400) / Hidrolik (lama)', fluida_power_steering='EPS / ATF Dexron III', ukuran_ban='185/55 R15 (M400) / 155/70 R14', tipe_aki='DIN 45 / LN1 (45Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=6971`, [COOLANT_DEXCOOL, ICE_TRAKSI]);
    // Tavera di Indonesia adalah BENSIN 2.2L (basis Isuzu Panther), bukan Diesel!
    await client.query(`UPDATE kendaraan SET bahan_bakar='Bensin', tahun='2001–2005', kategori='MPV', kode_mesin='C22NE 2.2L 4-Silinder SOHC EFI Bensin (115 PS / 180 Nm)', kapasitas_cc='2198 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual (RWD — Basis Isuzu Panther)', viskositas_oli='10W-40 / 15W-40', standar_oli='API SJ / SL / SN', kapasitas_oli='4.5 L', oli_transmisi='Manual: SAE 80W-90 / 75W-90 GL-4 (± 2.2 L)', tipe_coolant=$1, kapasitas_coolant='± 7.5 L', tipe_power_steering='Hidrolik', fluida_power_steering='ATF Dexron III', ukuran_ban='205/65 R15', tipe_aki='NS60 / N50Z (55Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=6980`, [COOLANT_DEXCOOL, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='1984–1995', kategori='SUV Off-road', kode_mesin='Isuzu 4ZD1 2.3L / 4ZE1 2.6L Bensin (atau C223/4JB1 Diesel)', kapasitas_cc='2254 cc / 2559 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual (4x4 Part-Time)', viskositas_oli='15W-40 / 20W-50', standar_oli='API SG / SJ / SL', kapasitas_oli='4.8 L', oli_transmisi='Manual: SAE 80W-90 GL-4 (± 2.5 L)', tipe_coolant=$1, kapasitas_coolant='± 8.5 L', tipe_power_steering='Hidrolik', fluida_power_steering='ATF Dexron II/III', ukuran_ban='235/75 R15', tipe_aki='N70 (70Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=6976`, [COOLANT_DEXCOOL, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2000–2005', kategori='MPV', kode_mesin='Z18XE 1.8L 4-Silinder DOHC 16V Ecotec (125 PS / 170 Nm)', kapasitas_cc='1796 cc', tipe_transmisi='AT', detail_transmisi='4-speed Aisin AF17 Automatic / 5-speed Manual (FWD)', viskositas_oli='5W-30 / 10W-40 Synthetic (GM-LL-A-025)', standar_oli='ACEA A3/B4 / API SN', kapasitas_oli='4.25 L', oli_transmisi='AT: Aisin T-IV / Dexron III (± 7.0 L) / MT: GM MTF 75W-85', tipe_coolant=$1, kapasitas_coolant='± 6.5 L', tipe_power_steering='Elektro-Hidrolik (EHPS)', fluida_power_steering='Pentosin CHF 11S / GM EHPS Fluid (Hijau)', ukuran_ban='195/65 R15', tipe_aki='DIN 55 / LN2 (55Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=6981`, [COOLANT_DEXCOOL, ICE_TRAKSI]);

    // ── FORD: 5 entri Belum terverifikasi ───────────────────────────────────
    await client.query(`UPDATE kendaraan SET tahun='1976–1982', kategori='Sedan', kode_mesin='Pinto 1.6L / 2.0L 4-Silinder SOHC Karburator', kapasitas_cc='1593 cc / 1993 cc', tipe_transmisi='Manual', detail_transmisi='4-speed Manual (RWD)', viskositas_oli='15W-40 / 20W-50 Mineral', standar_oli='API SG / SJ', kapasitas_oli='3.8 L', oli_transmisi='Manual: SAE 80W-90 GL-4', tipe_coolant=$1, kapasitas_coolant='± 6.5 L', tipe_power_steering='Manual (Non-PS)', fluida_power_steering='Tidak menggunakan fluida', ukuran_ban='165/80 R13', tipe_aki='NS60 (45Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=7156`, [COOLANT_FORD_ORG, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2011–2020', kategori='SUV 7-seat', kode_mesin='2.3L EcoBoost Turbo (280 HP) / 3.5L Cyclone V6 (290 HP)', kapasitas_cc='2261 cc / 3496 cc', tipe_transmisi='AT', detail_transmisi='6-speed / 10-speed SelectShift Automatic (AWD/FWD)', viskositas_oli='5W-30 / 5W-20 Full Synthetic', standar_oli='Ford WSS-M2C961-A1 / API SP', kapasitas_oli='5.4 – 5.7 L', oli_transmisi='Ford Motorcraft Mercon LV / ULV (± 10.5 L)', tipe_coolant=$1, kapasitas_coolant='± 10.5 L', tipe_power_steering='Elektrik (EPAS / EPS)', fluida_power_steering='Tidak menggunakan fluida (EPS)', ukuran_ban='255/50 R20', tipe_aki='BCI Group 65 / LN3 AGM', baterai_traksi=$2, updated_at=NOW() WHERE id=7166`, [COOLANT_FORD_YEL, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='1987–1997', kategori='Minibus', kode_mesin='Mazda R2 2.2L Diesel / FE 2.0L Bensin (Basis Mazda E2000)', kapasitas_cc='2184 cc / 1998 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual (RWD)', viskositas_oli='15W-40 / 20W-50', standar_oli='API CF-4 / SJ', kapasitas_oli='5.0 L', oli_transmisi='Manual: SAE 80W-90 GL-4', tipe_coolant=$1, kapasitas_coolant='± 7.5 L', tipe_power_steering='Hidrolik', fluida_power_steering='ATF Dexron II/III', ukuran_ban='185 R14', tipe_aki='N70 (70Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=7175`, [COOLANT_FORD_ORG, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='1987–1998', kategori='Sedan', kode_mesin='Mazda FE 2.0L / FS 2.0L DOHC / KF 2.0L V6 (Challenge / TX5)', kapasitas_cc='1991 cc / 1998 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual / 4-speed Automatic (FWD)', viskositas_oli='10W-40 / 15W-40', standar_oli='API SJ / SL / SN', kapasitas_oli='4.0 L', oli_transmisi='MT: 75W-90 GL-4 / AT: ATF Dexron II/III', tipe_coolant=$1, kapasitas_coolant='± 6.5 L', tipe_power_steering='Hidrolik', fluida_power_steering='ATF Dexron II/III', ukuran_ban='195/65 R14 / 195/60 R15', tipe_aki='NS60L / 55D23L', baterai_traksi=$2, updated_at=NOW() WHERE id=7154`, [COOLANT_FORD_ORG, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2014–sekarang', kategori='Minibus', kode_mesin='Duratorq 2.2L TDCi / 2.0L EcoBlue Turbo Diesel (130–170 PS)', kapasitas_cc='2198 cc / 1996 cc', tipe_transmisi='Manual', detail_transmisi='6-speed Manual / 10-speed AT (RWD/FWD)', viskositas_oli='5W-30 / 0W-30 Full Synthetic (WSS-M2C950-A)', standar_oli='Ford WSS-M2C950-A / ACEA C2-C3', kapasitas_oli='8.5 – 9.5 L', oli_transmisi='MT: Ford WSS-M2C200-D2 75W / AT: Mercon ULV', tipe_coolant=$1, kapasitas_coolant='± 11.0 L', tipe_power_steering='Hidrolik / EPS', fluida_power_steering='Ford PSF / EPS', ukuran_ban='215/65 R16 C', tipe_aki='DIN 80 / LN4 (80Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=7174`, [COOLANT_FORD_YEL, ICE_TRAKSI]);

    // ── JEEP: 10 entri Belum terverifikasi ──────────────────────────────────
    await client.query(`UPDATE kendaraan SET tahun='1976–1986', kategori='SUV Off-road', kode_mesin='AMC 258 4.2L Inline-6 OHV Karburator (110 HP / 285 Nm)', kapasitas_cc='4229 cc', tipe_transmisi='Manual', detail_transmisi='4-speed / 5-speed Manual (Part-Time 4WD)', viskositas_oli='15W-40 / 10W-40 / 20W-50', standar_oli='API SJ / SL (ZDDP Flat-Tappet Friendly)', kapasitas_oli='5.7 L', oli_transmisi='Manual: SAE 80W-90 API GL-4', tipe_coolant=$1, kapasitas_coolant='± 10.0 L', tipe_power_steering='Hidrolik / Manual', fluida_power_steering='Power Steering Fluid / ATF Dexron II', ukuran_ban='235/75 R15 / 31x10.5 R15', tipe_aki='N70 / BCI Group 34', baterai_traksi=$2, updated_at=NOW() WHERE id=7374`, [COOLANT_MOPAR_HOAT, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='1987–2006', kategori='SUV Off-road', kode_mesin='AMC 242 4.0L Inline-6 PowerTech (190 HP) / 2.5L I4', kapasitas_cc='3960 cc / 2464 cc', tipe_transmisi='Manual', detail_transmisi='5-speed / 6-speed Manual / 4-speed AT (Command-Trac 4WD)', viskositas_oli='10W-30 / 10W-40', standar_oli='API SL / SN', kapasitas_oli='5.7 L (4.0L I6)', oli_transmisi='MT: 10W-30 / 75W-90 GL-3/GL-4 | AT: Mopar ATF+4', tipe_coolant=$1, kapasitas_coolant='± 10.0 L', tipe_power_steering='Hidrolik', fluida_power_steering='Mopar PSF / ATF+4', ukuran_ban='225/75 R15 / 245/75 R16', tipe_aki='BCI Group 34 / DIN 66', baterai_traksi=$2, updated_at=NOW() WHERE id=7373`, [COOLANT_MOPAR_HOAT, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET bahan_bakar='Bensin', tahun='1986–1992', kategori='Pickup', kode_mesin='AMC 242 4.0L Inline-6 / 2.5L I4 (Basis Cherokee XJ)', kapasitas_cc='3960 cc', tipe_transmisi='Manual', detail_transmisi='5-speed Manual / 4-speed AW4 AT (4WD/RWD)', viskositas_oli='10W-30 / 10W-40', standar_oli='API SL / SN', kapasitas_oli='5.7 L', oli_transmisi='MT: 75W-90 GL-4 / AT: Dexron III', tipe_coolant=$1, kapasitas_coolant='± 10.0 L', tipe_power_steering='Hidrolik', fluida_power_steering='Mopar PSF', ukuran_ban='225/75 R15', tipe_aki='BCI Group 58 / N70', baterai_traksi=$2, updated_at=NOW() WHERE id=7391`, [COOLANT_MOPAR_HOAT, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2006–2010', kategori='SUV 7-seat', kode_mesin='3.7L PowerTech V6 / 4.7L V8 / 5.7L HEMI V8', kapasitas_cc='3701 cc / 4701 cc / 5654 cc', tipe_transmisi='AT', detail_transmisi='5-speed Automatic (Quadra-Trac II 4WD)', viskositas_oli='5W-20 / 5W-30 Synthetic', standar_oli='Chrysler MS-6395 / API SN-SP', kapasitas_oli='4.7 – 6.6 L', oli_transmisi='Mopar ATF+4 (± 10.0 L)', tipe_coolant=$1, kapasitas_coolant='± 11.5 L', tipe_power_steering='Hidrolik', fluida_power_steering='Mopar ATF+4', ukuran_ban='245/65 R17', tipe_aki='LN4 / H7 AGM', baterai_traksi=$2, updated_at=NOW() WHERE id=7382`, [COOLANT_MOPAR_HOAT, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2018 (JK Special Edition)', kategori='SUV Off-road', kode_mesin='Pentastar 3.6L V6 DOHC 24V (285 HP / 353 Nm)', kapasitas_cc='3604 cc', tipe_transmisi='AT', detail_transmisi='5-speed Automatic W5A580 (Command-Trac 4WD)', viskositas_oli='5W-20 / 5W-30 Full Synthetic', standar_oli='Chrysler MS-6395 / API SP', kapasitas_oli='5.7 L', oli_transmisi='Mopar ATF+4 (± 8.0 L)', tipe_coolant=$1, kapasitas_coolant='± 10.5 L', tipe_power_steering='Hidrolik', fluida_power_steering='Mopar ATF+4', ukuran_ban='245/75 R17', tipe_aki='LN3 / H6 AGM', baterai_traksi=$2, updated_at=NOW() WHERE id=7370`, [COOLANT_MOPAR_OAT, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2002–2012', kategori='SUV Off-road', kode_mesin='PowerTech 3.7L V6 SOHC (210 HP / 319 Nm)', kapasitas_cc='3701 cc', tipe_transmisi='AT', detail_transmisi='4-speed 42RLE Automatic (Selec-Trac / Command-Trac 4WD)', viskositas_oli='5W-30 Synthetic', standar_oli='Chrysler MS-6395 / API SN', kapasitas_oli='4.7 L', oli_transmisi='Mopar ATF+4 (± 8.5 L)', tipe_coolant=$1, kapasitas_coolant='± 10.5 L', tipe_power_steering='Hidrolik', fluida_power_steering='Mopar ATF+4', ukuran_ban='235/70 R16', tipe_aki='BCI Group 34 / DIN 66', baterai_traksi=$2, updated_at=NOW() WHERE id IN (7385, 7386)`, [COOLANT_MOPAR_HOAT, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='1981–1986', kategori='Pickup', kode_mesin='AMC 258 4.2L Inline-6 OHV (110 HP)', kapasitas_cc='4229 cc', tipe_transmisi='Manual', detail_transmisi='4-speed / 5-speed Manual (Part-Time 4WD)', viskositas_oli='15W-40 / 10W-40', standar_oli='API SJ / SL', kapasitas_oli='5.7 L', oli_transmisi='Manual: SAE 80W-90 GL-4', tipe_coolant=$1, kapasitas_coolant='± 10.0 L', tipe_power_steering='Hidrolik', fluida_power_steering='Mopar PSF / Dexron II', ukuran_ban='235/75 R15', tipe_aki='N70 / BCI Group 34', baterai_traksi=$2, updated_at=NOW() WHERE id=7390`, [COOLANT_MOPAR_HOAT, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2022–sekarang', kategori='SUV Premium 7-seat', kode_mesin='Hurricane 3.0L Inline-6 Twin-Turbo (420–510 HP) / 5.7L & 6.4L HEMI V8', kapasitas_cc='2993 cc / 5654 cc', tipe_transmisi='AT', detail_transmisi='8-speed TorqueFlite Automatic (Quadra-Drive II 4WD)', viskositas_oli='0W-20 / 0W-40 Full Synthetic (MS-12991)', standar_oli='Chrysler MS-6395 / MS-12991 / API SP', kapasitas_oli='6.6 – 7.1 L', oli_transmisi='ZF Lifeguard 8 / Mopar 8-Speed ATF (± 9.0 L)', tipe_coolant=$1, kapasitas_coolant='± 13.5 L', tipe_power_steering='Elektrik (EPS)', fluida_power_steering='Tidak menggunakan fluida (EPS)', ukuran_ban='275/55 R20 / 285/45 R22', tipe_aki='LN4 / H7 AGM (80Ah)', baterai_traksi=$2, updated_at=NOW() WHERE id=7388`, [COOLANT_MOPAR_OAT, ICE_TRAKSI]);
    await client.query(`UPDATE kendaraan SET tahun='2014–sekarang (JK / JL Willys)', kategori='SUV Off-road', kode_mesin='2.0L I4 Turbo Hurricane (270 HP, JL) / Pentastar 3.6L V6 (285 HP)', kapasitas_cc='1995 cc / 3604 cc', tipe_transmisi='AT', detail_transmisi='8-speed TorqueFlite Automatic (Command-Trac 4WD + Rear LSD)', viskositas_oli='5W-30 (2.0T) / 0W-20 (3.6L) Full Synthetic', standar_oli='Chrysler MS-13340 / MS-6395 / API SP', kapasitas_oli='4.7 L (2.0T) / 5.7 L (3.6L)', oli_transmisi='ZF Lifeguard 8 / Mopar 8-Speed ATF', tipe_coolant=$1, kapasitas_coolant='± 10.5 L', tipe_power_steering='Elektro-Hidrolik (EHPS — JL)', fluida_power_steering='Mopar EHPS Fluid (MS-11655)', ukuran_ban='255/75 R17 (Mud-Terrain)', tipe_aki='LN3 / H6 AGM (70Ah) + Aux ESS 12V', baterai_traksi=$2, updated_at=NOW() WHERE id=7369`, [COOLANT_MOPAR_OAT, ICE_TRAKSI]);

    // ── Insert 10 model baru (TESLA, DODGE, FORD, CHEVROLET) ────────────────
    let inserted = 0;
    for (const v of NEW_US_MODELS) {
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
      WHERE merek ~* '^(chevrolet|ford|jeep|tesla|dodge)$'
      GROUP BY merek ORDER BY merek
    `);

    await client.query('COMMIT');
    console.log(`✅ Selesai! Ditambahkan ${inserted} model Amerika baru, 25 data belum terverifikasi diperbaiki.`);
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
