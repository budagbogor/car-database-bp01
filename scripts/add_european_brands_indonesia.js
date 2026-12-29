'use strict';
require('dotenv').config();
const pool = require('../db');

const ICE_TRAKSI = 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)';
const COOLANT_VW = 'VW TL 774-L (G12evo) — Pink / Ungu (Si-OAT, Pre-Mixed 50/50)';
const COOLANT_JLR = 'Land Rover / Jaguar STJLR.651.5003 (OAT — Oranye/Pink, Pre-Mixed 50/50)';
const COOLANT_ITALY = 'Paraflu UP / FCA MS.90032 (OAT — Merah/Pink, Pre-Mixed 50/50)';

const NEW_EURO_MODELS = [
  // ── PORSCHE ───────────────────────────────────────────────────────────────
  {
    merek: 'PORSCHE', model: 'Macan (2.0T / S / GTS)', tahun: '2014–sekarang', kategori: 'SUV', bahan_bakar: 'Bensin',
    kode_mesin: 'EA888 2.0L Turbo (265 PS) / EA839 2.9L V6 Twin-Turbo (380–440 PS)', kapasitas_cc: '1984 cc / 2894 cc',
    tipe_transmisi: 'AT', detail_transmisi: '7-speed PDK Dual Clutch Transmission (AWD)',
    viskositas_oli: '0W-20 (C20) / 0W-30 (C30) / 0W-40 (A40) Full Synthetic', standar_oli: 'Porsche C20 / C30 / A40',
    kapasitas_oli: '5.2 L (2.0T) / 7.5 L (2.9 V6)', oli_transmisi: 'Porsche PDK Fluid (Pentosin FFL-3 / VW G 052 529, ± 7.0 L)',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 9.5 – 11.5 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc (6-Piston pada GTS)', minyak_rem: 'DOT 4 (ISO 4925 Class 6 LV)',
    ukuran_ban: '235/55 R19 (Depan) / 255/50 R19 (Belakang) — R20/R21 pada S/GTS', merek_ban_oem: 'Michelin Latitude / Pirelli P-Zero (N-Spec)',
    tekanan_ban: 'Depan: 33–36 PSI, Belakang: 36–39 PSI', tipe_aki: 'LN5 / H8 AGM (92Ah–95Ah)', merek_aki_oem: 'Varta / Banner AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mobil 1 ESP X2 0W-20 / ESP 0W-30 / FS 0W-40 (Porsche Approved)</div><div class="rek-item"><strong>Coolant:</strong> VW/Porsche G12evo Pink, Pentosin Pentofrost E</div>'
  },
  {
    merek: 'PORSCHE', model: 'Macan Electric (4 / Turbo)', tahun: '2024–sekarang', kategori: 'SUV', bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'Dual PMSM AWD 300 kW (Macan 4) / 470 kW (Turbo — 639 PS) — Platform PPE 800V', kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear AWD (EV)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Porsche EV Drive Unit Oil (± 1.5 L per axle)',
    tipe_coolant: 'Porsche / VW G12evo EV Coolant — Pink (Sirkuit Baterai HV 800V & eDrive)', kapasitas_coolant: '± 14.0 – 16.0 L',
    tipe_power_steering: 'Elektrik (EPS + Rear-Axle Steering)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + 240 kW Regenerative Braking', minyak_rem: 'DOT 4 LV',
    ukuran_ban: '255/55 R20 (Depan) / 295/45 R20 (Belakang)', merek_ban_oem: 'Michelin Pilot Sport EV / Pirelli (NE0)',
    tekanan_ban: 'Depan: 38 PSI, Belakang: 40 PSI', tipe_aki: '12V Lithium-ion Auxiliary', merek_aki_oem: 'Porsche / Varta',
    baterai_traksi: 'Lithium-ion (NMC CATL) 100.0 kWh (95 kWh usable) — Platform PPE 800V, DC Fast Charge 270 kW',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Porsche/VW Genuine G12evo EV Coolant</div>'
  },
  {
    merek: 'PORSCHE', model: 'Cayenne (3.0 V6 Turbo / E-Hybrid / Coupe)', tahun: '2018–sekarang', kategori: 'SUV', bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'EA839 3.0L V6 Turbo (353 PS) / E-Hybrid 3.0T + Motor Listrik 130 kW (470 PS)', kapasitas_cc: '2995 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed Tiptronic S Automatic (ZF 8HP, AWD)',
    viskositas_oli: '0W-20 (Porsche C20) / 0W-30 (Porsche C30) Full Synthetic', standar_oli: 'Porsche C20 / C30',
    kapasitas_oli: '7.6 L (dengan filter)', oli_transmisi: 'ZF Lifeguard 8 / Porsche Tiptronic ATF (± 9.0 L)',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: 'Mesin ± 11.5 L | Sirkuit HV E-Hybrid ± 3.5 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: 6-Piston Ventilated Disc, Belakang: 4-Piston Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '275/45 R20 (Depan) / 305/40 R20 (Belakang)', merek_ban_oem: 'Pirelli Scorpion / Michelin (N-Spec)',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 39 PSI', tipe_aki: '12V LiFePO4 / LN5 AGM (92Ah)', merek_aki_oem: 'Varta / Porsche LiFePO4',
    baterai_traksi: 'Lithium-ion (NMC) 17.9 kWh (2019–2023) / 25.9 kWh (2024+ E-Hybrid PHEV) — Tidak Ada pada varian non-hybrid',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mobil 1 ESP X2 0W-20 / ESP 0W-30 (Porsche C20/C30)</div><div class="rek-item"><strong>Coolant:</strong> VW/Porsche G12evo Pink</div>'
  },
  {
    merek: 'PORSCHE', model: 'Taycan (RWD / 4S / Turbo / Cross Turismo)', tahun: '2020–sekarang', kategori: 'Sedan Premium', bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'PMSM RWD / Dual PMSM AWD (300–700 kW) — Platform J1 800V', kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT', detail_transmisi: '2-speed Automatic Rear Axle + Single-Speed Front Axle (EV)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Porsche 2-Speed EV Transmission Fluid (Pentosin/OEM Spec)',
    tipe_coolant: 'Porsche / VW G12evo EV Coolant — Pink (Sirkuit Baterai HV 800V & Inverter)', kapasitas_coolant: '± 15.0 – 18.0 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: 6-Piston PSCB/PCCB Disc, Belakang: 4-Piston Disc + 290 kW Regen', minyak_rem: 'DOT 4 LV',
    ukuran_ban: '245/45 R20 (Depan) / 285/40 R20 (Belakang)', merek_ban_oem: 'Michelin Pilot Sport 4 / Pirelli P-Zero (NF0)',
    tekanan_ban: 'Depan: 39 PSI, Belakang: 39 PSI', tipe_aki: '12V LiFePO4 Auxiliary (40Ah)', merek_aki_oem: 'Porsche / LG',
    baterai_traksi: 'Lithium-ion (NMC LG) 79.2–93.4 kWh (2020–2024) / 89.0–105.0 kWh (2025+ Facelift) — 800V, DC 320 kW',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> Porsche/VW Genuine G12evo EV Coolant</div>'
  },
  {
    merek: 'PORSCHE', model: '911 (Carrera / Carrera S / GT3 — 991 & 992)', tahun: '2012–sekarang', kategori: 'Coupe', bahan_bakar: 'Bensin',
    kode_mesin: '3.0L Flat-6 Twin-Turbo (385–480 PS) / 4.0L NA Flat-6 (GT3 — 510 PS)', kapasitas_cc: '2981 cc / 3996 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed PDK Dual Clutch / 7-speed Manual (RWD / AWD)',
    viskositas_oli: '0W-40 Full Synthetic (Porsche C40 / A40)', standar_oli: 'Porsche C40 (992) / A40 (991)',
    kapasitas_oli: '8.3 L (3.0T) / 4.5 L kuras (Dry Sump GT3)', oli_transmisi: 'Porsche PDK Clutch Fluid (FFL-3) + Gear Oil terpisah',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 22.0 – 25.0 L (Rear Engine Front Radiators)',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: 6-Piston Ventilated Disc, Belakang: 4-Piston Disc', minyak_rem: 'DOT 4 (High Boiling Point)',
    ukuran_ban: '245/35 ZR20 (Depan) / 305/30 ZR21 (Belakang — 992)', merek_ban_oem: 'Michelin Pilot Sport 4S / Pirelli P-Zero (NA0)',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 36 PSI', tipe_aki: 'LN3 / H6 AGM (70Ah) atau 12V LiFePO4', merek_aki_oem: 'Varta / Banner AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mobil 1 ESP X3 0W-40 (Porsche C40) / Mobil 1 FS 0W-40 (A40)</div><div class="rek-item"><strong>Rem:</strong> Motul RBF 660, ATE TYP 200</div>'
  },
  {
    merek: 'PORSCHE', model: 'Panamera (2.9 V6 / E-Hybrid)', tahun: '2017–sekarang', kategori: 'Sedan Premium', bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'EA839 2.9L V6 Twin-Turbo (353 PS) / E-Hybrid + Motor Listrik (470 PS)', kapasitas_cc: '2894 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed PDK Dual Clutch Transmission (RWD / AWD)',
    viskositas_oli: '0W-20 (C20) / 0W-30 (C30) Full Synthetic', standar_oli: 'Porsche C20 / C30',
    kapasitas_oli: '7.6 L', oli_transmisi: 'Porsche PDK Fluid (Pentosin FFL-3)',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 12.0 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: 6-Piston Ventilated Disc, Belakang: 4-Piston Disc', minyak_rem: 'DOT 4 LV',
    ukuran_ban: '275/40 R20 (Depan) / 315/35 R20 (Belakang)', merek_ban_oem: 'Michelin Pilot Sport 4 / Pirelli (ND0)',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 38 PSI', tipe_aki: 'LN5 / H8 AGM (92Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion (NMC) 17.9 kWh (Gen 2) / 25.9 kWh (Gen 3 E-Hybrid PHEV) — Tidak Ada pada non-hybrid',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mobil 1 ESP X2 0W-20 / ESP 0W-30</div><div class="rek-item"><strong>Coolant:</strong> VW/Porsche G12evo Pink</div>'
  },
  {
    merek: 'PORSCHE', model: '718 Boxster / Cayman (2.0T / 2.5T / 4.0)', tahun: '2016–sekarang', kategori: 'Coupe', bahan_bakar: 'Bensin',
    kode_mesin: '2.0L Flat-4 Turbo (300 PS) / 2.5L Flat-4 Turbo (350 PS) / 4.0L Flat-6 (GTS/GT4)', kapasitas_cc: '1988 cc / 2497 cc / 3995 cc',
    tipe_transmisi: 'AT', detail_transmisi: '7-speed PDK Dual Clutch / 6-speed Manual (Mid-Engine RWD)',
    viskositas_oli: '0W-40 Full Synthetic (Porsche A40 / C40)', standar_oli: 'Porsche A40 / C40',
    kapasitas_oli: '5.7 L (2.0/2.5T) / 7.8 L (4.0)', oli_transmisi: 'Porsche PDK Fluid (Pentosin FFL-3)',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 20.0 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: 4-Piston Ventilated Disc', minyak_rem: 'DOT 4',
    ukuran_ban: '235/40 ZR19 (Depan) / 265/40 ZR19 (Belakang)', merek_ban_oem: 'Michelin Pilot Sport 4S / Pirelli P-Zero (N-Spec)',
    tekanan_ban: 'Depan: 30 PSI, Belakang: 32 PSI', tipe_aki: 'LN3 / H6 AGM (70Ah)', merek_aki_oem: 'Varta / Banner AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mobil 1 FS 0W-40 (A40) / ESP X3 0W-40 (C40)</div><div class="rek-item"><strong>Coolant:</strong> VW/Porsche G12evo Pink</div>'
  },

  // ── LAND ROVER ────────────────────────────────────────────────────────────
  {
    merek: 'LAND ROVER', model: 'Defender (90 / 110 — P300 / P400 MHEV)', tahun: '2020–sekarang', kategori: 'SUV Off-road', bahan_bakar: 'Bensin',
    kode_mesin: 'Ingenium PT204 2.0L Turbo (P300, 300 PS) / PT306 3.0L I6 MHEV (P400, 400 PS)', kapasitas_cc: '1997 cc / 2996 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed ZF 8HP Automatic (Permanent AWD + Twin-Speed Transfer Box)',
    viskositas_oli: '0W-20 Full Synthetic (STJLR.03.5006)', standar_oli: 'Jaguar Land Rover STJLR.03.5006 / ACEA C5',
    kapasitas_oli: '7.0 L (2.0T) / 8.8 L (3.0 I6)', oli_transmisi: 'ZF Lifeguard 8 (± 8.5 L)',
    tipe_coolant: COOLANT_JLR, kapasitas_coolant: '± 10.5 – 12.5 L',
    tipe_power_steering: 'Elektrik (EPAS / EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc (ABS + Terrain Response 2)', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '255/65 R19 / 255/60 R20', merek_ban_oem: 'Goodyear Wrangler All-Terrain / Pirelli Scorpion',
    tekanan_ban: 'Depan: 34 PSI, Belakang: 37 PSI', tipe_aki: 'LN5 / H8 AGM (90Ah–95Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion 48V (0.2 kWh — Mild Hybrid MHEV pada P400; Tidak Ada pada P300)',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Castrol EDGE Professional E 0W-20 (STJLR.03.5006), Mobil 1 ESP X2 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> ZF Lifeguard 8</div><div class="rek-item"><strong>Coolant:</strong> JLR Genuine OAT Orange/Pink, Prestone Dex-Cool</div>'
  },
  {
    merek: 'LAND ROVER', model: 'Range Rover (L405 / L460 — 3.0 MHEV / PHEV / 4.4 V8)', tahun: '2013–sekarang', kategori: 'SUV', bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'Ingenium 3.0L I6 MHEV/PHEV (P400 / P460e) / BMW N63 4.4L V8 Twin-Turbo (P530)', kapasitas_cc: '2996 cc / 4395 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed ZF 8HP Automatic (AWD + Electronic Air Suspension)',
    viskositas_oli: '0W-20 (STJLR.03.5006 — I6) / 0W-30 (V8 BMW LL-12 FE)', standar_oli: 'STJLR.03.5006 / ACEA C5',
    kapasitas_oli: '8.8 L (3.0 I6) / 10.5 L (4.4 V8)', oli_transmisi: 'ZF Lifeguard 8 (± 9.0 L)',
    tipe_coolant: COOLANT_JLR, kapasitas_coolant: '± 12.0 – 15.0 L',
    tipe_power_steering: 'Elektrik (EPAS + All-Wheel Steering)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Heavy-Duty Ventilated Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '285/45 R22 / 275/50 R21', merek_ban_oem: 'Pirelli Scorpion Zero / Michelin',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 38 PSI', tipe_aki: 'LN5 / H8 AGM (95Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion 48V (MHEV) / 38.2 kWh NMC (P460e / P550e PHEV — Pendingin Cairan)',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Castrol EDGE Professional E 0W-20, Mobil 1 ESP X2 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> ZF Lifeguard 8</div>'
  },
  {
    merek: 'LAND ROVER', model: 'Range Rover Velar (2.0T / P400e PHEV)', tahun: '2017–sekarang', kategori: 'SUV', bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'Ingenium PT204 2.0L Turbo (P250, 250 PS) / P400e 2.0T + Motor Listrik (404 PS PHEV)', kapasitas_cc: '1997 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed ZF 8HP Automatic (AWD)',
    viskositas_oli: '0W-20 Full Synthetic (STJLR.03.5006)', standar_oli: 'STJLR.03.5006 / ACEA C5',
    kapasitas_oli: '7.0 L (dengan filter)', oli_transmisi: 'ZF Lifeguard 8 (± 8.5 L)',
    tipe_coolant: COOLANT_JLR, kapasitas_coolant: '± 10.5 L',
    tipe_power_steering: 'Elektrik (EPAS / EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '255/50 R20 / 265/45 R21', merek_ban_oem: 'Pirelli Scorpion Verde / Continental',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 37 PSI', tipe_aki: 'LN4 / H7 AGM (80Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion (NMC) 19.2 kWh (P400e PHEV) — Tidak Ada pada P250 Bensin',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Castrol EDGE Professional E 0W-20, Mobil 1 ESP X2 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> ZF Lifeguard 8</div>'
  },
  {
    merek: 'LAND ROVER', model: 'Range Rover Evoque (2.0T Ingenium)', tahun: '2012–sekarang', kategori: 'SUV Compact', bahan_bakar: 'Bensin',
    kode_mesin: '2.0L Si4 EcoBoost (L538, 240 PS) / Ingenium 2.0L Turbo (L551, P200/P250)', kapasitas_cc: '1997 cc',
    tipe_transmisi: 'AT', detail_transmisi: '9-speed ZF 9HP Automatic (AWD)',
    viskositas_oli: '0W-20 (Ingenium STJLR.03.5006) / 5W-30 (Si4 lama)', standar_oli: 'STJLR.03.5006 / ACEA C5',
    kapasitas_oli: '6.5 – 7.0 L', oli_transmisi: 'ZF Lifeguard 9 (± 6.0 L)',
    tipe_coolant: COOLANT_JLR, kapasitas_coolant: '± 8.5 L',
    tipe_power_steering: 'Elektrik (EPAS / EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '235/50 R20 / 235/55 R19', merek_ban_oem: 'Pirelli Scorpion Verde / Michelin',
    tekanan_ban: 'Depan: 34 PSI, Belakang: 34 PSI', tipe_aki: 'LN4 / H7 AGM (80Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Castrol EDGE Professional E 0W-20, Mobil 1 ESP X2 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> ZF Lifeguard 9</div>'
  },
  {
    merek: 'LAND ROVER', model: 'Discovery Sport (2.0T)', tahun: '2015–sekarang', kategori: 'SUV 7-seat', bahan_bakar: 'Bensin',
    kode_mesin: 'Ingenium PT204 2.0L Turbo (P200/P250, 200–249 PS)', kapasitas_cc: '1997 cc',
    tipe_transmisi: 'AT', detail_transmisi: '9-speed ZF 9HP Automatic (AWD)',
    viskositas_oli: '0W-20 Full Synthetic (STJLR.03.5006)', standar_oli: 'STJLR.03.5006 / ACEA C5',
    kapasitas_oli: '7.0 L', oli_transmisi: 'ZF Lifeguard 9 (± 6.0 L)',
    tipe_coolant: COOLANT_JLR, kapasitas_coolant: '± 8.5 L',
    tipe_power_steering: 'Elektrik (EPAS / EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '235/55 R19 / 235/50 R20', merek_ban_oem: 'Pirelli Scorpion / Continental',
    tekanan_ban: 'Depan: 34 PSI, Belakang: 36 PSI', tipe_aki: 'LN4 / H7 AGM (80Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Castrol EDGE Professional E 0W-20, Mobil 1 ESP X2 0W-20</div>'
  },

  // ── JAGUAR ────────────────────────────────────────────────────────────────
  {
    merek: 'JAGUAR', model: 'F-PACE (2.0T / 3.0 V6)', tahun: '2016–sekarang', kategori: 'SUV', bahan_bakar: 'Bensin',
    kode_mesin: 'Ingenium 2.0L Turbo (P250, 250 PS) / 3.0L V6 Supercharged (340–380 PS)', kapasitas_cc: '1997 cc / 2995 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed ZF 8HP Automatic (AWD)',
    viskositas_oli: '0W-20 Full Synthetic (STJLR.03.5006)', standar_oli: 'STJLR.03.5006 / ACEA C5',
    kapasitas_oli: '7.0 L (2.0T) / 7.25 L (3.0 V6)', oli_transmisi: 'ZF Lifeguard 8 (± 8.5 L)',
    tipe_coolant: COOLANT_JLR, kapasitas_coolant: '± 10.0 L',
    tipe_power_steering: 'Elektrik (EPAS / EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '255/55 R19 / 255/50 R20', merek_ban_oem: 'Pirelli Scorpion Zero / Continental',
    tekanan_ban: 'Depan: 34 PSI, Belakang: 34 PSI', tipe_aki: 'LN5 / H8 AGM (90Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Castrol EDGE Professional E 0W-20, Mobil 1 ESP X2 0W-20</div><div class="rek-item"><strong>Transmisi:</strong> ZF Lifeguard 8</div>'
  },
  {
    merek: 'JAGUAR', model: 'I-PACE (EV400)', tahun: '2022–sekarang', kategori: 'SUV', bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'Dual PMSM AWD 294 kW (400 PS / 696 Nm)', kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear AWD (EV)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Jaguar EV Drive Unit Oil (Castrol BOT 350 M3 Spec)',
    tipe_coolant: 'Jaguar Land Rover EV OAT Coolant (STJLR.651.5003 — Sirkuit Baterai HV 90 kWh & Dual Motor)', kapasitas_coolant: '± 12.5 L',
    tipe_power_steering: 'Elektrik (EPAS / EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + Regenerative Braking', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '245/50 R20', merek_ban_oem: 'Pirelli P-Zero / Goodyear Eagle F1',
    tekanan_ban: 'Depan: 38 PSI, Belakang: 38 PSI', tipe_aki: 'LN2 / DIN 60 AGM (12V Auxiliary)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion (NMC LG) 90.0 kWh (84.7 kWh usable, 388V) — Pendingin Cairan',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV, Motul DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> JLR Genuine OAT Coolant</div>'
  },
  {
    merek: 'JAGUAR', model: 'XE / XF (2.0T Ingenium)', tahun: '2016–sekarang', kategori: 'Sedan Premium', bahan_bakar: 'Bensin',
    kode_mesin: 'Ingenium PT204 2.0L Turbo (P250, 250 PS / 365 Nm)', kapasitas_cc: '1997 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed ZF 8HP Automatic (RWD)',
    viskositas_oli: '0W-20 Full Synthetic (STJLR.03.5006)', standar_oli: 'STJLR.03.5006 / ACEA C5',
    kapasitas_oli: '7.0 L', oli_transmisi: 'ZF Lifeguard 8 (± 8.5 L)',
    tipe_coolant: COOLANT_JLR, kapasitas_coolant: '± 9.0 L',
    tipe_power_steering: 'Elektrik (EPAS / EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '225/45 R18 / 245/45 R18', merek_ban_oem: 'Pirelli Cinturato P7 / Dunlop',
    tekanan_ban: 'Depan: 34 PSI, Belakang: 34 PSI', tipe_aki: 'LN4 / H7 AGM (80Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Castrol EDGE Professional E 0W-20, Mobil 1 ESP X2 0W-20</div>'
  },

  // ── AUDI (Melengkapi lini resmi Audi Indonesia) ───────────────────────────
  {
    merek: 'Audi', model: 'Q3 (1.4 TFSI / 2.0 TFSI)', tahun: '2013–sekarang', kategori: 'SUV Compact', bahan_bakar: 'Bensin',
    kode_mesin: 'EA211 1.4L TFSI (150 PS) / EA888 2.0L TFSI Quattro (180–230 PS)', kapasitas_cc: '1395 cc / 1984 cc',
    tipe_transmisi: 'AT', detail_transmisi: '6-speed / 7-speed S tronic Dual Clutch (FWD / Quattro)',
    viskositas_oli: '5W-30 / 0W-20 Full Synthetic (VW 504 00 / 508 00)', standar_oli: 'VW 504 00 / 508 00 / ACEA C3',
    kapasitas_oli: '4.3 L (1.4T) / 5.7 L (2.0T)', oli_transmisi: 'VW/Audi Dual Clutch Oil G 052 182 / G 055 529 (± 6.0 L)',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 7.5 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc, Belakang: Solid Disc', minyak_rem: 'DOT 4 Class 6 LV (VW 501 14)',
    ukuran_ban: '235/55 R18 / 235/50 R19', merek_ban_oem: 'Continental / Pirelli / Hankook',
    tekanan_ban: 'Depan: 34 PSI, Belakang: 34 PSI', tipe_aki: 'LN3 / H6 AGM (70Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Liqui Moly Top Tec 4200 5W-30, Mobil 1 ESP 5W-30, Motul Specific 504/507</div><div class="rek-item"><strong>Coolant:</strong> VW/Audi G12evo Pink</div>'
  },
  {
    merek: 'Audi', model: 'A5 / A6 (2.0 TFSI / 3.0 TFSI)', tahun: '2015–sekarang', kategori: 'Sedan Premium', bahan_bakar: 'Bensin',
    kode_mesin: 'EA888 2.0L TFSI (190–245 PS) / EA839 3.0L V6 TFSI MHEV (340 PS)', kapasitas_cc: '1984 cc / 2995 cc',
    tipe_transmisi: 'AT', detail_transmisi: '7-speed S tronic Dual Clutch (FWD / Quattro)',
    viskositas_oli: '0W-20 (VW 508 00) / 5W-30 (VW 504 00) Full Synthetic', standar_oli: 'VW 508 00 / 504 00',
    kapasitas_oli: '5.2 L (2.0T) / 7.6 L (3.0 V6)', oli_transmisi: 'VW/Audi S tronic DL382 Fluid G 055 529 (± 4.5 L)',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 8.5 – 10.5 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '245/45 R18 / 245/40 R19', merek_ban_oem: 'Michelin / Pirelli / Continental',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 35 PSI', tipe_aki: 'LN4 / H7 AGM (80Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion 12V / 48V MHEV (pada generasi C8 / B9.5)',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Liqui Moly Top Tec 6200 0W-20 / 4200 5W-30, Mobil 1 ESP X2 0W-20</div>'
  },
  {
    merek: 'Audi', model: 'A8 L (3.0 TFSI Quattro)', tahun: '2018–sekarang', kategori: 'Sedan Premium', bahan_bakar: 'Bensin',
    kode_mesin: 'EA839 3.0L V6 TFSI 48V MHEV (340 PS / 500 Nm)', kapasitas_cc: '2995 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed Tiptronic Automatic (ZF 8HP, Quattro AWD)',
    viskositas_oli: '0W-20 Full Synthetic (VW 508 00)', standar_oli: 'VW 508 00 / ACEA C5',
    kapasitas_oli: '7.6 L', oli_transmisi: 'ZF Lifeguard 8 / VW G 060 162 (± 9.0 L)',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 11.5 L',
    tipe_power_steering: 'Elektrik (EPS + Dynamic All-Wheel Steering)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '255/45 R19 / 265/40 R20', merek_ban_oem: 'Pirelli P-Zero / Michelin',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 36 PSI', tipe_aki: 'LN5 / H8 AGM (92Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion 48V (0.5 kWh — Mild Hybrid MHEV)',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Liqui Moly Top Tec 6200 0W-20, Mobil 1 ESP X2 0W-20</div>'
  },
  {
    merek: 'Audi', model: 'Q8 (3.0 TFSI Quattro)', tahun: '2019–sekarang', kategori: 'SUV', bahan_bakar: 'Bensin',
    kode_mesin: 'EA839 3.0L V6 TFSI 48V MHEV (340 PS / 500 Nm)', kapasitas_cc: '2995 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed Tiptronic Automatic (ZF 8HP, Quattro AWD)',
    viskositas_oli: '0W-20 Full Synthetic (VW 508 00)', standar_oli: 'VW 508 00 / ACEA C5',
    kapasitas_oli: '7.6 L', oli_transmisi: 'ZF Lifeguard 8 / VW G 060 162',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 11.5 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: 6-Piston Ventilated Disc, Belakang: Ventilated Disc', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '285/45 R21 / 285/40 R22', merek_ban_oem: 'Continental SportContact / Hankook',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 38 PSI', tipe_aki: 'LN5 / H8 AGM (92Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion 48V (0.5 kWh — Mild Hybrid MHEV)',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Liqui Moly Top Tec 6200 0W-20, Mobil 1 ESP X2 0W-20</div>'
  },
  {
    merek: 'Audi', model: 'Q8 e-tron (50 / 55 Quattro)', tahun: '2023–sekarang', kategori: 'SUV', bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'Dual Asynchronous Motor Quattro AWD 250 kW (50) / 300 kW (55 — 408 PS)', kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT', detail_transmisi: 'Single-Speed Reduction Gear AWD (EV)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Audi EV Gearbox Oil (VW G 052 549 Spec)',
    tipe_coolant: 'VW/Audi G12evo EV Coolant — Pink (Sirkuit Baterai HV & Dual Motor)', kapasitas_coolant: '± 15.0 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Ventilated Disc + Regenerative Braking', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '255/50 R20 / 265/45 R21', merek_ban_oem: 'Bridgestone Alenza / Continental',
    tekanan_ban: 'Depan: 38 PSI, Belakang: 40 PSI', tipe_aki: 'LN3 / H6 AGM (12V Auxiliary)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion (NMC) 95.0 kWh (50) / 114.0 kWh (55, 106 kWh usable) — 400V, DC 170 kW',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> VW/Audi G12evo EV Coolant</div>'
  },
  {
    merek: 'Audi', model: 'RS e-tron GT / e-tron GT', tahun: '2022–sekarang', kategori: 'Sedan Premium', bahan_bakar: 'Listrik (BEV)',
    kode_mesin: 'Dual PMSM Quattro AWD 390 kW (GT) / 475 kW (RS — 646 PS) — Platform J1 800V', kapasitas_cc: 'N/A (Motor Listrik)',
    tipe_transmisi: 'AT', detail_transmisi: '2-speed Automatic Rear Axle + Single-Speed Front Axle (EV)',
    viskositas_oli: 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)', standar_oli: 'N/A (BEV)', kapasitas_oli: 'N/A (BEV)',
    oli_transmisi: 'Audi/Porsche 2-Speed EV Transmission Fluid',
    tipe_coolant: 'VW/Audi G12evo EV Coolant — Pink (Sirkuit Baterai HV 800V)', kapasitas_coolant: '± 15.0 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: 6-Piston Tungsten-Carbide/Ceramic Disc, Belakang: 4-Piston Disc', minyak_rem: 'DOT 4 LV',
    ukuran_ban: '245/45 R20 (Depan) / 285/40 R20 (Belakang)', merek_ban_oem: 'Michelin Pilot Sport 4S / Goodyear',
    tekanan_ban: 'Depan: 39 PSI, Belakang: 39 PSI', tipe_aki: '12V LiFePO4 Auxiliary', merek_aki_oem: 'Audi / Varta',
    baterai_traksi: 'Lithium-ion (NMC) 93.4 kWh (83.7 kWh usable) — Platform J1 800V, DC Fast Charge 270 kW',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Rem:</strong> ATE SL.6 DOT 4 LV</div><div class="rek-item"><strong>Coolant:</strong> VW/Audi G12evo EV Coolant</div>'
  },

  // ── FIAT ──────────────────────────────────────────────────────────────────
  {
    merek: 'FIAT', model: '500 / Abarth 595 (1.4L / 1.4T)', tahun: '2013–2019', kategori: 'City Car', bahan_bakar: 'Bensin',
    kode_mesin: '1.4L MultiAir 16V (100 HP) / 1.4L T-Jet Turbo (Abarth 595 — 145–180 HP)', kapasitas_cc: '1368 cc',
    tipe_transmisi: 'AMT', detail_transmisi: '5-speed Dualogic / MTA Automated Manual / 5-speed MT (FWD)',
    viskositas_oli: '5W-40 Full Synthetic (FIAT 9.55535-S2) / 10W-50 (Abarth)', standar_oli: 'FIAT 9.55535-S2 / ACEA C3',
    kapasitas_oli: '3.2 – 3.8 L', oli_transmisi: 'Tutela Transmission Technyx 75W-85 GL-4+ (± 1.7 L) + Tutela CS Speed (Actuator)',
    tipe_coolant: COOLANT_ITALY, kapasitas_coolant: '± 4.8 L',
    tipe_power_steering: 'Elektrik (Dualdrive EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: Ventilated Disc (Brembo pada Abarth), Belakang: Solid Disc', minyak_rem: 'DOT 4',
    ukuran_ban: '185/55 R15 / 195/45 R16 / 205/40 R17 (Abarth)', merek_ban_oem: 'Pirelli P-Zero Nero / Michelin',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 30 PSI', tipe_aki: 'DIN 50 / LN1 EFB (50Ah)', merek_aki_oem: 'Magneti Marelli / Varta',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Selenia K Pure Energy 5W-40 / Abarth 10W-50, Motul 8100 X-clean 5W-40</div><div class="rek-item"><strong>Coolant:</strong> Paraflu UP Red/Pink</div>'
  },

  // ── MASERATI ──────────────────────────────────────────────────────────────
  {
    merek: 'MASERATI', model: 'Grecale (GT / Modena 2.0 MHEV / Trofeo 3.0 V6)', tahun: '2023–sekarang', kategori: 'SUV', bahan_bakar: 'Bensin',
    kode_mesin: '2.0L I4 Turbo 48V MHEV (300–330 HP) / Nettuno 3.0L V6 Twin-Turbo (530 HP)', kapasitas_cc: '1995 cc / 2992 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed ZF 8HP Automatic (AWD)',
    viskositas_oli: '0W-30 / 5W-40 Full Synthetic (Maserati Approved)', standar_oli: 'ACEA C2 / C3 / API SP',
    kapasitas_oli: '5.5 L (2.0T) / 7.5 L (Nettuno V6)', oli_transmisi: 'ZF Lifeguard 8 (± 8.5 L)',
    tipe_coolant: COOLANT_ITALY, kapasitas_coolant: '± 10.5 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan & Belakang: Brembo Ventilated Disc', minyak_rem: 'DOT 4 LV',
    ukuran_ban: '255/45 R20 (Depan) / 295/40 R20 (Belakang)', merek_ban_oem: 'Pirelli P-Zero / Bridgestone (MGT)',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 36 PSI', tipe_aki: 'LN4 / H7 AGM (80Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion 48V (MHEV pada GT/Modena; Tidak Ada pada Trofeo)',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 0W-30 / 5W-40, Pennzoil Platinum Euro</div><div class="rek-item"><strong>Transmisi:</strong> ZF Lifeguard 8</div>'
  },
  {
    merek: 'MASERATI', model: 'Levante (3.0 V6 Twin-Turbo / Modena)', tahun: '2017–2024', kategori: 'SUV', bahan_bakar: 'Bensin',
    kode_mesin: 'Ferrari-built F160 3.0L V6 Twin-Turbo (350–430 HP)', kapasitas_cc: '2979 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed ZF 8HP70 Automatic (Q4 AWD)',
    viskositas_oli: '5W-40 Full Synthetic (Ferrari/Maserati Approved)', standar_oli: 'ACEA A3/B4 / API SN-SP',
    kapasitas_oli: '7.5 L', oli_transmisi: 'ZF Lifeguard 8 (± 9.0 L)',
    tipe_coolant: COOLANT_ITALY, kapasitas_coolant: '± 12.0 L',
    tipe_power_steering: 'Elektrik (EPS, 2018+) / Hidrolik (2017)', fluida_power_steering: 'EPS / Pentosin CHF 11S (2017)',
    tipe_sistem_rem: 'Depan: 6-Piston Brembo Disc, Belakang: Ventilated Disc', minyak_rem: 'DOT 4',
    ukuran_ban: '265/45 R20 (Depan) / 295/40 R20 (Belakang)', merek_ban_oem: 'Pirelli P-Zero / Continental (MGT)',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 36 PSI', tipe_aki: 'LN5 / H8 AGM (95Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 5W-40 (OEM Maserati), Pennzoil Platinum Euro 5W-40</div>'
  },
  {
    merek: 'MASERATI', model: 'Ghibli (3.0 V6 Twin-Turbo / 2.0 MHEV)', tahun: '2014–2024', kategori: 'Sedan Premium', bahan_bakar: 'Bensin',
    kode_mesin: 'F160 3.0L V6 Twin-Turbo (350–430 HP) / 2.0L Turbo 48V MHEV (330 HP)', kapasitas_cc: '2979 cc / 1995 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed ZF 8HP70 Automatic (RWD / Q4 AWD)',
    viskositas_oli: '5W-40 Full Synthetic (V6) / 0W-30 (2.0 MHEV)', standar_oli: 'ACEA A3/B4 / C2',
    kapasitas_oli: '7.5 L (V6) / 5.5 L (2.0T)', oli_transmisi: 'ZF Lifeguard 8 (± 9.0 L)',
    tipe_coolant: COOLANT_ITALY, kapasitas_coolant: '± 11.5 L',
    tipe_power_steering: 'Elektrik (EPS, 2018+) / Hidrolik (2014–2017)', fluida_power_steering: 'EPS / Pentosin CHF 11S',
    tipe_sistem_rem: 'Depan: 6-Piston Brembo Disc, Belakang: 4-Piston Disc', minyak_rem: 'DOT 4',
    ukuran_ban: '245/45 R19 (Depan) / 275/40 R19 (Belakang)', merek_ban_oem: 'Pirelli P-Zero (MGT)',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 35 PSI', tipe_aki: 'LN5 / H8 AGM (95Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: 'Lithium-ion 48V (MHEV pada varian 2.0 Hybrid; Tidak Ada pada V6)',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 5W-40 (V6) / 0W-30 (MHEV)</div>'
  },

  // ── LAMBORGHINI ───────────────────────────────────────────────────────────
  {
    merek: 'LAMBORGHINI', model: 'Urus (S / Performante / SE PHEV)', tahun: '2018–sekarang', kategori: 'SUV', bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'EA825 4.0L V8 Twin-Turbo (650–666 CV) / SE PHEV + Motor Listrik (800 CV)', kapasitas_cc: '3996 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed ZF 8HP Automatic (AWD + Torque Vectoring)',
    viskositas_oli: '0W-40 Full Synthetic (VW 511 00 / Porsche C40)', standar_oli: 'VW 511 00 / Porsche C40',
    kapasitas_oli: '9.5 L (dengan filter)', oli_transmisi: 'ZF Lifeguard 8 (± 9.5 L)',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 14.5 L',
    tipe_power_steering: 'Elektrik (EPS + Rear-Wheel Steering)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Depan: 440mm 10-Piston Carbon-Ceramic Disc, Belakang: 370mm 6-Piston CCB', minyak_rem: 'DOT 4 Class 6 LV',
    ukuran_ban: '285/45 R21 (Depan) / 315/40 R21 (Belakang) — R22/R23 opsional', merek_ban_oem: 'Pirelli P-Zero (L-Spec)',
    tekanan_ban: 'Depan: 38 PSI, Belakang: 40 PSI', tipe_aki: '12V LiFePO4 / LN5 AGM (92Ah)', merek_aki_oem: 'Varta / Porsche-VW LiFePO4',
    baterai_traksi: 'Lithium-ion (NMC) 25.9 kWh (khusus Urus SE PHEV) — Tidak Ada pada Urus S/Performante',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mobil 1 ESP X3 0W-40 (VW 511 00), Castrol EDGE Supercar 0W-40</div><div class="rek-item"><strong>Coolant:</strong> VW/Audi G12evo Pink</div>'
  },
  {
    merek: 'LAMBORGHINI', model: 'Huracan (EVO / Tecnica / Sterrato)', tahun: '2014–2024', kategori: 'Coupe', bahan_bakar: 'Bensin',
    kode_mesin: '5.2L V10 Naturally Aspirated DOHC (610–640 CV)', kapasitas_cc: '5204 cc',
    tipe_transmisi: 'AT', detail_transmisi: '7-speed LDF Dual Clutch Transmission (RWD / AWD)',
    viskositas_oli: '5W-40 / 0W-40 Full Synthetic (VW 502 00)', standar_oli: 'VW 502 00 / ACEA A3/B4',
    kapasitas_oli: '8.3 L (Dry Sump)', oli_transmisi: 'VW/Lamborghini DCT Fluid G 052 529 (± 7.5 L)',
    tipe_coolant: COOLANT_VW, kapasitas_coolant: '± 22.0 L',
    tipe_power_steering: 'Elektrik (LDS / EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Carbon-Ceramic Disc (Depan 6-Piston, Belakang 4-Piston)', minyak_rem: 'DOT 4 (High Boiling Point)',
    ukuran_ban: '245/30 R20 (Depan) / 305/30 R20 (Belakang)', merek_ban_oem: 'Pirelli P-Zero / Bridgestone Potenza Sport (L-Spec)',
    tekanan_ban: 'Depan: 35 PSI, Belakang: 35 PSI', tipe_aki: 'LN4 / H7 AGM (80Ah)', merek_aki_oem: 'Varta AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Mobil 1 FS 0W-40, Castrol EDGE 5W-40, Shell Helix Ultra 5W-40</div>'
  },

  // ── FERRARI ───────────────────────────────────────────────────────────────
  {
    merek: 'FERRARI', model: 'Roma / Portofino M (3.9 V8 Twin-Turbo)', tahun: '2020–sekarang', kategori: 'Coupe', bahan_bakar: 'Bensin',
    kode_mesin: 'F154 BH 3.9L V8 Twin-Turbo DOHC (620 CV / 760 Nm)', kapasitas_cc: '3855 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed F1 Dual Clutch Transmission (Wet DCT, RWD)',
    viskositas_oli: '5W-40 Full Synthetic (Shell Helix Ultra Ferrari Approved)', standar_oli: 'API SP / ACEA A3/B4 (Ferrari OEM)',
    kapasitas_oli: '10.0 L (Dry Sump)', oli_transmisi: 'Shell Spirax S5 DCT 11 / Ferrari F1 DCT Fluid',
    tipe_coolant: COOLANT_ITALY, kapasitas_coolant: '± 15.0 L',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Carbon-Ceramic Disc (Brembo 6-Piston Depan / 4-Piston Belakang)', minyak_rem: 'DOT 4 (High Boiling Point)',
    ukuran_ban: '245/35 ZR20 (Depan) / 285/35 ZR20 (Belakang)', merek_ban_oem: 'Michelin Pilot Sport 4S / Pirelli P-Zero (K-Spec)',
    tekanan_ban: 'Depan: 33 PSI, Belakang: 33 PSI', tipe_aki: 'LN4 / H7 AGM (80Ah)', merek_aki_oem: 'FIAMM / Varta AGM',
    baterai_traksi: ICE_TRAKSI,
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 5W-40 (OEM Ferrari)</div><div class="rek-item"><strong>Rem:</strong> Brembo HTC 64T, Motul RBF 660</div>'
  },
  {
    merek: 'FERRARI', model: '296 GTB / GTS (3.0 V6 PHEV)', tahun: '2022–sekarang', kategori: 'Coupe', bahan_bakar: 'Bensin + Listrik (Hybrid HEV / PHEV)',
    kode_mesin: 'F163 3.0L 120° V6 Twin-Turbo (663 CV) + Motor Listrik MGU-K (167 CV — Total 830 CV)', kapasitas_cc: '2992 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed F1 Dual Clutch Transmission (RWD)',
    viskositas_oli: '5W-40 Full Synthetic (Shell Helix Ultra Ferrari Approved)', standar_oli: 'Ferrari OEM / API SP',
    kapasitas_oli: '9.5 L (Dry Sump)', oli_transmisi: 'Shell Spirax S5 DCT 11 / Ferrari F1 DCT Fluid',
    tipe_coolant: COOLANT_ITALY, kapasitas_coolant: '± 16.0 L (Mesin + Sirkuit Baterai HV & Inverter)',
    tipe_power_steering: 'Elektrik (EPS)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Carbon-Ceramic Disc (ABS Evo Brake-by-Wire)', minyak_rem: 'DOT 4 LV High Temp',
    ukuran_ban: '245/35 ZR20 (Depan) / 305/35 ZR20 (Belakang)', merek_ban_oem: 'Michelin Pilot Sport Cup 2R / PS4S (K-Spec)',
    tekanan_ban: 'Depan: 32 PSI, Belakang: 32 PSI', tipe_aki: '12V LiFePO4 Auxiliary', merek_aki_oem: 'Ferrari / Varta',
    baterai_traksi: 'Lithium-ion (NMC) 7.45 kWh (High-Voltage PHEV Pack — Pendingin Cairan)',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 5W-40 (OEM Ferrari)</div>'
  },
  {
    merek: 'FERRARI', model: 'Purosangue (6.5 V12)', tahun: '2023–sekarang', kategori: 'SUV', bahan_bakar: 'Bensin',
    kode_mesin: 'F140 IA 6.5L V12 Naturally Aspirated (725 CV / 716 Nm)', kapasitas_cc: '6496 cc',
    tipe_transmisi: 'AT', detail_transmisi: '8-speed F1 Dual Clutch (Rear Transaxle) + 2-Speed PTU Front AWD',
    viskositas_oli: '5W-40 Full Synthetic (Shell Helix Ultra Ferrari Approved)', standar_oli: 'Ferrari OEM / API SP',
    kapasitas_oli: '12.5 L (Dry Sump)', oli_transmisi: 'Shell Spirax S5 DCT 11 + Ferrari PTU Fluid',
    tipe_coolant: COOLANT_ITALY, kapasitas_coolant: '± 18.0 L',
    tipe_power_steering: 'Elektrik (EPS + 4-Wheel Independent Steering)', fluida_power_steering: 'Tidak menggunakan fluida (EPS)',
    tipe_sistem_rem: 'Carbon-Ceramic Disc (Brembo 6-Piston Depan / 4-Piston Belakang)', minyak_rem: 'DOT 4 LV High Temp',
    ukuran_ban: '255/35 R22 (Depan) / 315/30 R23 (Belakang)', merek_ban_oem: 'Michelin Pilot Sport 4S (K-Spec)',
    tekanan_ban: 'Depan: 36 PSI, Belakang: 38 PSI', tipe_aki: '12V LiFePO4 + 48V Active Suspension Pack', merek_aki_oem: 'Ferrari / Varta',
    baterai_traksi: '48V Lithium-ion Battery (khusus sistem Ferrari Active Suspension Technology)',
    rekomendasi_aftermarket: '<div class="rek-item"><strong>Mesin:</strong> Shell Helix Ultra 5W-40 (OEM Ferrari)</div>'
  }
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    let inserted = 0;
    for (const v of NEW_EURO_MODELS) {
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
    await client.query('COMMIT');
    console.log(`✅ Ditambahkan ${inserted} model merek Eropa baru!`);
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
